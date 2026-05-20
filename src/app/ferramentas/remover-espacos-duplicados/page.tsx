import type { Metadata } from "next";
import { PageLayout } from "@/components/shared/page-layout";
import { RelatedTools } from "@/components/shared/related-tools";
import { TextCleaner } from "@/components/tools/text-cleaner/text-cleaner";

export const metadata: Metadata = {
	title: "Remover Espaços Duplicados do Texto Online | Ferramenta Ninja",
	description:
		"Remova espaços duplicados e normalize seu texto automaticamente. Ideal para limpar textos copiados de PDFs, Word ou planilhas.",
	openGraph: {
		images: [
			{
				url: `/api/og?title=Remover%20Espa%C3%A7os%20Duplicados%20do%20Texto%20Online%20%7C%20Ferramenta%20Ninja`,
				width: 1200,
				height: 630,
			},
		],
	},
	keywords: [
		"remover espacos duplicados",
		"tirar espacos extras texto",
		"normalizar espacos texto",
	],

	twitter: {
		card: "summary_large_image",
		images: [
			`/api/og?title=Remover%20Espa%C3%A7os%20Duplicados%20do%20Texto%20Online%20%7C%20Ferramenta%20Ninja`,
		],
	},
};

function SeoContent() {
	return (
		<>
			<section>
				<h2 className="mb-4 text-xl font-bold text-foreground">
					Por que remover espaços duplicados?
				</h2>
				<p>
					Espaços duplicados podem causar problemas de leitura, quebra de layout
					e inconsistências em dados.
				</p>
			</section>

			<section>
				<h2 className="mb-4 text-xl font-bold text-foreground">Quando usar</h2>
				<div className="space-y-3">
					<p>Texto copiado de PDF ou Word</p>
					<p>Dados exportados com formatação incorreta</p>
					<p>Preparação de texto para código</p>
				</div>
			</section>
		</>
	);
}

export default function Page() {
	return (
		<PageLayout
			maxWidth="1280"
			compact
			toolHref="/ferramentas/remover-espacos-duplicados"
			title="Remover Espaços Duplicados"
			description="Elimine espaços extras do seu texto com um clique."
			relatedTools={
				<RelatedTools currentHref="/ferramentas/remover-espacos-duplicados" />
			}
			extraContent={<SeoContent />}
		>
			<TextCleaner
				defaultOptions={{
					removeExtraSpaces: true,
					removeInvisible: false,
					removeLineBreaks: false,
					trimLines: false,
				}}
			/>
		</PageLayout>
	);
}
