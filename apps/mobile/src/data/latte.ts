import type { Lang } from '@/i18n';
import { CONTENT, type LatteLessonText } from './content';
import type { PatternId } from '@/lib/latte';

/** Ordem das lições: primeiro o preparo, depois os desenhos do mais simples ao mais difícil. */
export const LESSON_IDS = ['milk', 'pour', 'heart', 'tulip', 'rosetta'] as const;
export type LessonId = (typeof LESSON_IDS)[number];

export const lessonText = (lang: Lang, id: LessonId): LatteLessonText => CONTENT[lang].latte[id];

/** Só os desenhos têm simulador; "milk" e "pour" são só leitura. */
export const isPattern = (id: string): id is PatternId => id === 'heart' || id === 'tulip' || id === 'rosetta';
