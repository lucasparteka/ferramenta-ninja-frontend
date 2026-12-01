"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import {
	ADSENSE_CLIENT,
	ADSENSE_ENABLED,
	ADSENSE_EXCLUDED_PREFIXES,
} from "@/lib/ads/config";

const SCRIPT_ID = "adsbygoogle-js";

/**
 * Injeta o adsbygoogle.js uma única vez, depois da hidratação.
 * Não usa next/script porque o atributo data-nscript gera aviso no AdSense.
 * Rotas excluídas (ex.: /curriculo-render, usada pelo Puppeteer) nunca
 * carregam o script.
 */
export function AdSenseScript() {
	const pathname = usePathname();

	useEffect(() => {
		if (!ADSENSE_ENABLED) return;
		if (ADSENSE_EXCLUDED_PREFIXES.some((p) => pathname.startsWith(p))) return;
		if (document.getElementById(SCRIPT_ID)) return;

		const script = document.createElement("script");
		script.id = SCRIPT_ID;
		script.async = true;
		script.crossOrigin = "anonymous";
		script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;
		document.head.appendChild(script);
	}, [pathname]);

	return null;
}
