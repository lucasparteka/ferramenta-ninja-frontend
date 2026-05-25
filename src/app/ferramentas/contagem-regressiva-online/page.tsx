import type { Metadata } from "next";
import { PageLayout } from "@/components/shared/page-layout";
import { RelatedTools } from "@/components/shared/related-tools";
import { Countdown } from "@/components/tools/countdown/countdown";

export const metadata: Metadata = {
	title: "Contagem Regressiva Online Gratuita | Ferramenta Ninja",
	description:
		"Use nosso timer de contagem regressiva online com presets de tempo, alarme sonoro e controle personalizado. Rápido, gratuito e sem cadastro.",
	keywords: [
		"contagem regressiva",
		"timer online",
		"cronometro regressivo",
		"alarme online",
		"timer produtividade",
		"pomodoro timer",
	],
	openGraph: {
		title: "Contagem Regressiva Online Gratuita | Ferramenta Ninja",
		description:
			"Use nosso timer de contagem regressiva online com presets de tempo, alarme sonoro e controle personalizado. Rápido, gratuito e sem cadastro.",
		images: [
			{
				url: `/api/og?title=Contagem%20Regressiva%20Online%20Gratuita%20%7C%20Ferramenta%20Ninja`,
				width: 1200,
				height: 630,
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		images: [
			`/api/og?title=Contagem%20Regressiva%20Online%20Gratuita%20%7C%20Ferramenta%20Ninja`,
		],
	},
};

const faq = [
	{
		question: "Preciso criar uma conta para usar?",
		answer:
			"Não. A ferramenta é 100% gratuita e funciona diretamente no navegador, sem cadastro ou instalação.",
	},
	{
		question: "O alarme sonoro funciona em qualquer navegador?",
		answer:
			"Sim, desde que o navegador suporte a Web Audio API. Recomendamos Chrome, Firefox, Safari ou Edge atualizados.",
	},
	{
		question: "Posso usar o timer em segundo plano?",
		answer:
			"Sim. O timer continua contando mesmo se você minimizar a aba ou trocar de janela, mas o som do alarme só tocará se a aba estiver ativa ou se o navegador permitir notificações em segundo plano.",
	},
];

function SeoContent() {
	return (
		<>
			<section>
				<h2 className="mb-4 text-xl font-bold text-foreground">
					Para que usar a Contagem Regressiva Online?
				</h2>
				<div className="space-y-3">
					<p>
						Nossa ferramenta de contagem regressiva é ideal para diversas
						situações do dia a dia:
					</p>
					<ul className="list-disc space-y-2 pl-6">
						<li>
							<strong className="text-foreground">Produtividade:</strong> use a
							técnica Pomodoro com timers de 25 ou 50 minutos para focar nas
							suas tarefas.
						</li>
						<li>
							<strong className="text-foreground">Cozinha:</strong> controle o
							tempo de preparo de receitas, descanso de massas e temperagem de
							alimentos.
						</li>
						<li>
							<strong className="text-foreground">Exercícios:</strong>{" "}
							cronometre séries, descanso entre exercícios e alongamentos.
						</li>
						<li>
							<strong className="text-foreground">Estudos:</strong> organize
							sessões de estudo com pausas programadas para melhorar a retenção.
						</li>
						<li>
							<strong className="text-foreground">Reuniões:</strong> mantenha
							apresentações e calls dentro do tempo previsto.
						</li>
					</ul>
				</div>
			</section>

			<section>
				<h2 className="mb-4 text-xl font-bold text-foreground">
					Como usar a ferramenta
				</h2>
				<div className="space-y-3">
					<p>
						Escolha um dos <strong>presets rápidos</strong> (1, 5, 10, 30, 50
						minutos ou 1 hora) ou defina um <strong>tempo personalizado</strong>{" "}
						usando os campos de horas, minutos e segundos. Clique em{" "}
						<strong>Iniciar</strong> e acompanhe o progresso visual no círculo.
						Você pode pausar, retomar ou resetar a qualquer momento.
					</p>
					<p>
						Ao final da contagem, um <strong>alarme sonoro</strong> avisará que
						o tempo acabou. Você pode ativar ou desativar o som clicando no
						ícone de volume.
					</p>
				</div>
			</section>

			<section>
				<h2 className="mb-4 text-xl font-bold text-foreground">
					Compatibilidade
				</h2>
				<div className="space-y-3">
					<p>
						A ferramenta funciona em qualquer dispositivo com navegador moderno:
						Windows, macOS, Linux, Android e iOS. Não é necessário instalar
						aplicativos.
					</p>
				</div>
			</section>
		</>
	);
}

export default function ContagemRegressivaOnlinePage() {
	return (
		<PageLayout
			maxWidth="1280"
			compact
			toolHref="/ferramentas/contagem-regressiva-online"
			title="Contagem Regressiva Online"
			description="Timer de contagem regressiva com presets, tempo personalizado, alarme sonoro e visualização em círculo. Gratuito e sem cadastro."
			relatedTools={
				<RelatedTools currentHref="/ferramentas/contagem-regressiva-online" />
			}
			extraContent={<SeoContent />}
			faq={faq}
		>
			<Countdown />
		</PageLayout>
	);
}
