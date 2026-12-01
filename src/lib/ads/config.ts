/**
 * Configuração do Google AdSense.
 *
 * Tudo vem de variáveis NEXT_PUBLIC_* (embutidas no build). Sem
 * NEXT_PUBLIC_ADSENSE_CLIENT, nenhum script, meta tag, ads.txt ou bloco de
 * anúncio é gerado — útil para desenvolvimento local.
 */
export const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? "";

export const ADSENSE_ENABLED = /^ca-pub-\d+$/.test(ADSENSE_CLIENT);

/** ID do editor sem o prefixo "ca-" (formato usado no ads.txt). */
export const ADSENSE_PUBLISHER_ID = ADSENSE_CLIENT.replace(/^ca-/, "");

/** IDs dos blocos de anúncio criados no painel do AdSense. */
export const ADSENSE_SLOTS = {
	/** Logo abaixo da ferramenta (PageLayout). */
	toolBottom: process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOOL ?? "",
	/** Entre o conteúdo explicativo e o FAQ (PageLayout). */
	content: process.env.NEXT_PUBLIC_ADSENSE_SLOT_CONTENT ?? "",
	/** Final do artigo (BlogLayout). */
	blog: process.env.NEXT_PUBLIC_ADSENSE_SLOT_BLOG ?? "",
} as const;

/** Rotas onde o script do AdSense nunca deve ser carregado. */
export const ADSENSE_EXCLUDED_PREFIXES = ["/curriculo-render"];
