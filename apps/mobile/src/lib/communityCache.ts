// Cache da comunidade (ADR-0033): a tela abre com o que foi visto por último e atualiza por trás.
// Fica no aparelho, separado por conta, e some ao sair.
import { appStorage } from '@/store/storage';
import type { PostCard } from './cloud/apiClient';

const KEY = 'community-cache-v1';
/** Os links de foto vencem em 1 hora no servidor; reaproveitamos por menos que isso. */
export const URL_TTL_MS = 50 * 60_000;

type Box = { uid: string; values: Record<string, unknown> };

function load(): Box | null {
  try {
    const raw = appStorage.getItem(KEY) as string | null;
    const box = raw ? (JSON.parse(raw) as Box) : null;
    return box && typeof box.uid === 'string' && box.values ? box : null;
  } catch {
    return null;
  }
}

export function readCache<T>(uid: string, key: string): T | null {
  const box = load();
  return box?.uid === uid ? ((box.values[key] as T) ?? null) : null;
}

export function writeCache(uid: string, key: string, value: unknown): void {
  const box = load();
  const values = box?.uid === uid ? box.values : {};
  try {
    appStorage.setItem(KEY, JSON.stringify({ uid, values: { ...values, [key]: value } } satisfies Box));
  } catch {
    // sem espaço: a comunidade só volta a carregar do servidor
  }
}

export function clearCache(): void {
  try {
    appStorage.removeItem(KEY);
  } catch {
    // nada guardado
  }
}

export type FeedCache = { posts: PostCard[]; next: string | null; /** quando o link das fotos de cada post foi recebido */ urlsAt: Record<string, number> };

/**
 * O servidor assina um link de foto novo a cada pedido, o que faria a imagem baixar de novo. Enquanto o link antigo
 * ainda vale, ele continua sendo usado. O resto do post (curtidas, comentários) é sempre o novo.
 */
export function mergeFeed(cached: FeedCache | null, posts: PostCard[], next: string | null, now: number): FeedCache {
  const old = new Map((cached?.posts ?? []).map((p) => [p.id, p]));
  const urlsAt: Record<string, number> = {};
  const merged = posts.map((p) => {
    const prev = old.get(p.id);
    const at = cached?.urlsAt[p.id];
    if (prev && at !== undefined && now - at < URL_TTL_MS && prev.images.length === p.images.length) {
      urlsAt[p.id] = at;
      return { ...p, images: prev.images };
    }
    urlsAt[p.id] = now;
    return p;
  });
  return { posts: merged, next, urlsAt };
}
