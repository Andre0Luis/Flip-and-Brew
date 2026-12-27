// Cache da comunidade (ADR-0033): a tela abre com o que foi visto por último e atualiza por trás.
// Fica no aparelho, separado por conta, e some ao sair.
import { appStorage } from '@/store/storage';
import type { PostCard } from './cloud/apiClient';

const KEY = 'community-cache-v1';
/** Os links de foto vencem em 1 hora no servidor; reaproveitamos por menos que isso. */
export const URL_TTL_MS = 50 * 60_000;

/** Espera antes de gravar: abrir a aba muda várias chaves seguidas, e cada gravação trava a tela por um instante. */
const FLUSH_MS = 500;
/** De quantos posts guardamos os comentários; os abertos há mais tempo saem. */
export const MAX_COMMENT_LISTS = 20;

type Box = { uid: string; values: Record<string, unknown> };

// O cache vive na memória; o aparelho só é lido uma vez e gravado com atraso.
let memory: Box | null | undefined;
let timer: ReturnType<typeof setTimeout> | null = null;

const load = (): Box | null => (memory === undefined ? (memory = readStored()) : memory);

function readStored(): Box | null {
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
  const values = box?.uid === uid ? { ...box.values } : {};
  delete values[key]; // a chave volta para o fim: a ordem diz qual lista foi vista por último
  values[key] = value;
  const comments = Object.keys(values).filter((k) => k.startsWith('comments-'));
  for (const k of comments.slice(0, Math.max(0, comments.length - MAX_COMMENT_LISTS))) delete values[k];
  memory = { uid, values };
  timer ??= setTimeout(flushCache, FLUSH_MS);
}

/** Grava já o que estava esperando. */
export function flushCache(): void {
  if (!timer) return;
  clearTimeout(timer);
  timer = null;
  try {
    if (memory) appStorage.setItem(KEY, JSON.stringify(memory));
  } catch {
    // sem espaço: a comunidade só volta a carregar do servidor
  }
}

export function clearCache(): void {
  if (timer) clearTimeout(timer);
  timer = null;
  memory = null;
  try {
    appStorage.removeItem(KEY);
  } catch {
    // nada guardado
  }
}

export type FeedCache = { posts: PostCard[]; next: string | null; /** quando o link das fotos de cada post foi recebido */ urlsAt: Record<string, number> };

let tailStale = false;
/** Depois de bloquear ou desfazer uma amizade, as páginas antigas do feed podem ter posts que não devem mais aparecer. */
export const markTailStale = () => void (tailStale = true);
export function takeTailStale(): boolean {
  const was = tailStale;
  tailStale = false;
  return was;
}

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

/**
 * Junta a primeira página, recém-chegada, ao que já estava na tela.
 * - O servidor assina um link de foto novo a cada pedido, o que faria a imagem baixar de novo: enquanto o antigo vale, ele fica.
 * - Post sem mudança continua sendo o mesmo objeto, para o cartão dele não ser desenhado de novo.
 * - As páginas seguintes, já carregadas, ficam (senão a lista encolhe e a rolagem pula), desde que as fotos ainda valham.
 */
export function mergeFeed(cached: FeedCache | null, posts: PostCard[], next: string | null, now: number, keepTail = true): FeedCache {
  const old = new Map((cached?.posts ?? []).map((p) => [p.id, p]));
  const fresh = (id: string) => now - (cached?.urlsAt[id] ?? -Infinity) < URL_TTL_MS;
  const urlsAt: Record<string, number> = {};
  const merged = posts.map((p) => {
    const prev = old.get(p.id);
    if (prev && fresh(p.id) && prev.images.length === p.images.length) {
      urlsAt[p.id] = cached!.urlsAt[p.id];
      const kept = { ...p, images: prev.images };
      return same(prev, kept) ? prev : kept;
    }
    urlsAt[p.id] = now;
    return p;
  });
  // Só há continuação se a página nova termina num post que já estava na lista; senão haveria um buraco no meio.
  const last = next && posts.length ? (cached?.posts.findIndex((p) => p.id === posts[posts.length - 1].id) ?? -1) : -1;
  const tail = last >= 0 ? cached!.posts.slice(last + 1) : [];
  if (!keepTail || !tail.length || !tail.every((p) => fresh(p.id))) return { posts: merged, next, urlsAt };
  for (const p of tail) urlsAt[p.id] = cached!.urlsAt[p.id];
  return { posts: [...merged, ...tail], next: cached!.next, urlsAt };
}

/** Acrescenta a página pedida com o cursor `before`. Se a lista mudou enquanto ela vinha, é ignorada. */
export function appendFeed(cached: FeedCache, before: string, posts: PostCard[], next: string | null, now: number): FeedCache {
  if (cached.next !== before) return cached;
  const seen = new Set(cached.posts.map((p) => p.id));
  const added = posts.filter((p) => !seen.has(p.id));
  return { posts: [...cached.posts, ...added], next, urlsAt: { ...cached.urlsAt, ...Object.fromEntries(added.map((p) => [p.id, now])) } };
}
