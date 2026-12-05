// Aviso de novidades: abre uma vez depois que o app é atualizado. Funções puras, testáveis em Node.

export type Release = {
  /** Identificador da versão das novidades. Mude quando houver algo novo para contar; quem já viu não vê de novo. */
  id: string;
  /** Prefixos de chave de tradução: cada um precisa de `<prefixo>.title` e `<prefixo>.body` em pt, en e es. */
  items: readonly string[];
};

/** A mais nova vem primeiro. Para anunciar uma versão nova, acrescente um item aqui e as chaves nos três idiomas. */
export const RELEASES: readonly Release[] = [
  { id: 'r2', items: ['news.r2.offline', 'news.r2.alerts', 'news.r2.latte', 'news.r2.community', 'news.r2.widgets', 'news.r2.help', 'news.r2.prices', 'news.r2.noSubs'] },
];

export const LATEST_RELEASE = RELEASES[0].id;

/**
 * Mostra o aviso quando a pessoa já passou da introdução, terminou o tutorial e ainda não viu esta versão.
 * Quem acabou de instalar o app não vê: tudo é novidade para essa pessoa (a loja marca como visto ao fim da introdução).
 */
export function shouldShowWhatsNew(s: { onboarded: boolean; tutorialDone: boolean; seenRelease: string | null | undefined }, latest = LATEST_RELEASE): boolean {
  return s.onboarded && s.tutorialDone && s.seenRelease !== latest;
}
