"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { ADSENSE_CLIENT, ADSENSE_ENABLED } from "@/lib/ads/config";
import { cn } from "@/lib/utils";

declare global {
	interface Window {
		adsbygoogle?: unknown[];
	}
}

type AdSlotProps = {
	/** ID do bloco de anúncio (data-ad-slot). Vazio = não renderiza nada. */
	slot: string;
	/** "display" = responsivo padrão; "in-article" = formato fluido para textos. */
	variant?: "display" | "in-article";
	className?: string;
};

/**
 * Bloco de anúncio manual do AdSense.
 *
 * Usa a rota como `key` para recriar o <ins> a cada navegação client-side
 * (o App Router não recarrega a página, então cada rota precisa de um push
 * novo). Reserva altura mínima para evitar CLS e some se o AdSense não
 * preencher o espaço (ver .ad-slot em globals.css).
 */
export function AdSlot({ slot, variant = "display", className }: AdSlotProps) {
	const pathname = usePathname();

	if (!ADSENSE_ENABLED || !slot) return null;

	return (
		<AdUnit
			key={pathname}
			slot={slot}
			variant={variant}
			className={className}
		/>
	);
}

function AdUnit({
	slot,
	variant,
	className,
}: Required<Omit<AdSlotProps, "className">> & { className?: string }) {
	const insRef = useRef<HTMLModElement>(null);

	useEffect(() => {
		const ins = insRef.current;
		// Evita push duplo (StrictMode / re-render) no mesmo <ins>.
		if (!ins || ins.dataset.adsbygoogleStatus) return;
		try {
			window.adsbygoogle = window.adsbygoogle || [];
			window.adsbygoogle.push({});
		} catch {
			// Bloqueador de anúncios ou script ainda indisponível: ignora.
		}
	}, []);

	const isInArticle = variant === "in-article";

	return (
		<aside
			aria-label="Publicidade"
			className={cn("ad-slot mx-auto w-full", className)}
		>
			<span className="mb-1 block text-center text-[10px] uppercase tracking-wider text-muted-foreground">
				Publicidade
			</span>
			<ins
				ref={insRef}
				className="adsbygoogle block min-h-[100px] w-full"
				style={isInArticle ? { textAlign: "center" } : undefined}
				data-ad-client={ADSENSE_CLIENT}
				data-ad-slot={slot}
				data-ad-format={isInArticle ? "fluid" : "auto"}
				data-ad-layout={isInArticle ? "in-article" : undefined}
				data-full-width-responsive={isInArticle ? undefined : "true"}
			/>
		</aside>
	);
}
