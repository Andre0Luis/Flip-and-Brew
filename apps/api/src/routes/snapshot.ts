import { eq } from 'drizzle-orm';
import { Hono } from 'hono';
import { snapshotPutSchema } from '../shared.js';
import type { Env } from '../auth/middleware.js';
import type { Db } from '../db/client.js';
import { auditLog, userSnapshots } from '../db/schema.js';
import { checkCoins, coinsOf } from '../lib/coinGuard.js';
import { HttpError, jsonBody, parse } from '../lib/errors.js';

/** Backup do progresso. Mesma ideia do Firestore de hoje: o app decide quem é mais novo; o servidor só impede regravar com dado mais velho. */
export function snapshotRoutes(db: Db) {
  const r = new Hono<Env>();

  r.get('/me/snapshot', async (c) => {
    const [row] = await db.select().from(userSnapshots).where(eq(userSnapshots.userId, c.get('profile').id));
    if (!row) throw new HttpError(404, 'no_snapshot', 'Ainda não há backup.');
    return c.json({ v: row.version, updatedAt: row.updatedAt, data: row.data });
  });

  r.put('/me/snapshot', async (c) => {
    const id = c.get('profile').id;
    const body = parse(snapshotPutSchema, await jsonBody(c));
    const [cur] = await db.select({ updatedAt: userSnapshots.updatedAt, data: userSnapshots.data }).from(userSnapshots).where(eq(userSnapshots.userId, id));
    if (cur && cur.updatedAt > body.updatedAt) {
      throw new HttpError(409, 'stale_snapshot', 'O servidor tem um backup mais novo.', { currentUpdatedAt: cur.updatedAt });
    }
    // Guarda de moedas (ADR-0030): valor impossível é recusado; salto suspeito é aceito e fica na trilha de auditoria.
    const prevCoins = cur ? coinsOf((cur.data ?? {}) as Record<string, unknown>) : undefined;
    const check = checkCoins({ next: coinsOf(body.data), nextAt: body.updatedAt, prev: cur ? { coins: prevCoins, at: cur.updatedAt } : null, now: Date.now() });
    if (!check.ok) throw new HttpError(400, 'invalid_coins', 'O saldo de moedas do backup não é válido.');
    if (check.suspect) {
      await db.insert(auditLog).values({ actorId: id, action: 'snapshot.coins_suspect', target: id, meta: { why: check.why, from: prevCoins ?? null, to: coinsOf(body.data) ?? null, delta: check.delta, limit: check.limit } });
    }
    const values = { userId: id, data: body.data, updatedAt: body.updatedAt, version: body.v };
    await db.insert(userSnapshots).values(values).onConflictDoUpdate({ target: userSnapshots.userId, set: { data: values.data, updatedAt: values.updatedAt, version: values.version } });
    return c.json({ updatedAt: body.updatedAt });
  });

  return r;
}
