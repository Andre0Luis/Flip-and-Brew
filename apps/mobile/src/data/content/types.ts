export type QuoteText = { text: string; author: string; source: string; context: string; tryToday: string[] };
export type ArticleText = { title: string; summary: string; oneLine: string; inApp: string; body: string[]; tryToday: string[] };
export type PracticeText = { title: string; text: string };
export type LatteLessonText = { title: string; summary: string; steps: string[]; tips: string[] };
export type ItemText = { name: string; blurb: string };
/** Um assunto da tela de ajuda. */
/** `android` e `ios` são linhas que só aparecem naquele sistema: o iPhone não pode citar o outro (diretriz 2.3.10 da Apple). */
export type HelpTopic = { id: string; title: string; body: string[]; android?: string[]; ios?: string[] };

/** Texto da tela "Por que este app existe", escrito pelo criador. */
export type CreatorText = { title: string; byline: string; motto: string; blocks: { heading: string; text: string }[]; closing: string; signature: string };

export type Content = {
  creator: CreatorText;
  /** lições da aba Latte art: milk, pour, heart, tulip, rosetta */
  latte: Record<string, LatteLessonText>;
  /** assuntos da tela de ajuda, na ordem em que aparecem */
  help: HelpTopic[];
  quotes: Record<string, QuoteText>;
  articles: Record<string, ArticleText>;
  practices: Record<string, PracticeText>;
  items: Record<string, ItemText>;
};
