import { useCallback, useState } from 'react';
import { readCache, writeCache } from '@/lib/communityCache';

/** Um estado que nasce do cache da conta e é guardado a cada mudança. `null` quando ainda não há nada. */
export function useCached<T>(uid: string, key: string): [T | null, (next: T | ((prev: T | null) => T)) => void] {
  const [box, setBox] = useState(() => ({ key, value: readCache<T>(uid, key) }));
  // Trocar de chave (outro escopo do ranking) lê o cache dela na hora.
  const current = box.key === key ? box.value : readCache<T>(uid, key);
  const set = useCallback(
    (next: T | ((prev: T | null) => T)) => {
      setBox((b) => {
        const prev = b.key === key ? b.value : readCache<T>(uid, key);
        const value = typeof next === 'function' ? (next as (p: T | null) => T)(prev) : next;
        if (b.key === key && value === prev) return b;
        writeCache(uid, key, value);
        return { key, value };
      });
    },
    [uid, key],
  );
  return [current, set];
}
