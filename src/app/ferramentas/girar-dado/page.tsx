import type { Metadata } from "next";
import { PageLayout } from "@/components/shared/page-layout";
import { RelatedTools } from "@/components/shared/related-tools";
import { DiceRoller } from "@/components/tools/dice-roller/dice-roller";

export const metadata: Metadata = {
	title: "Girar Dado Online | D6 Virtual Grátis | Ferramenta Ninja",
	description:
		"Role um dado D6 virtual com animação 3D realista. Ideal para RPG, jogos de tabuleiro, sorteios e decisões aleatórias. Grátis, sem cadastro.",
	openGraph: {
		images: [
			{
				url: `/api/og?title=Girar%20Dado%20Online%20Gr%C3%A1tis%20%7C%20Ferramenta%20Ninja`,
				width: 1200,
				height: 630,
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		images: [
			`/api/og?title=Girar%20Dado%20Online%20Gr%C3%A1tis%20%7C%20Ferramenta%20Ninja`,
		],
	},
};

function SeoContent() {
	return (
		<>
			<section>
				<h2 className="mb-4 text-base font-semibold text-foreground">
					O que é um dado virtual?
				</h2>
				<p className="text-pretty">
					Um dado virtual é uma versão digital de um dado físico tradicional.
					Ele simula a aleatoriedade de um dado real usando algoritmos de
					números aleatórios do navegador. Diferente de um dado físico, o dado
					virtual nunca "vicia" ou desgasta com o uso — cada rolagem é
					independente e imprevisível.
				</p>
				<p className="mt-3 text-pretty">
					Esta ferramenta usa um cubo 3D com animação realista que gira e quica
					até parar em um valor, simulando a experiência visual de rolar um dado
					de verdade. O resultado é exibido em destaque e registrado
					automaticamente no histórico.
				</p>
			</section>

			<section>
				<h2 className="mb-4 text-base font-semibold text-foreground">
					Para que usar um dado online?
				</h2>
				<div className="space-y-3">
					<p className="text-pretty">
						Um dado D6 virtual é útil em diversas situações:
					</p>
					<ul className="list-disc space-y-2 pl-6">
						<li>
							<strong className="text-foreground">RPG:</strong> role dados para
							ataques, dano, perícias e testes em jogos de mesa como Dungeons
							&amp; Dragons, Tormenta, 3D&amp;T e outros.
						</li>
						<li>
							<strong className="text-foreground">Jogos de tabuleiro:</strong>{" "}
							substitua dados perdidos ou use como rolagem extra sem precisar
							carregar dados físicos.
						</li>
						<li>
							<strong className="text-foreground">Sorteios:</strong> realize
							sorteios simples com resultado justo e aleatório.
						</li>
						<li>
							<strong className="text-foreground">Decisões rápidas:</strong> não
							sabe o que escolher? Role um dado e deixe o acaso decidir.
						</li>
					</ul>
				</div>
			</section>

			<section>
				<h2 className="mb-4 text-base font-semibold text-foreground">
					Perguntas frequentes
				</h2>
				<div className="space-y-6">
					<div>
						<h3 className="mb-1 font-semibold text-foreground">
							Os resultados são realmente aleatórios?
						</h3>
						<p>
							Sim. Esta ferramenta usa a API{" "}
							<code className="font-mono text-sm">crypto.getRandomValues</code>{" "}
							do navegador, que fornece aleatoriedade criptograficamente segura.
							Cada rolagem é independente das anteriores e não segue padrões
							previsíveis.
						</p>
					</div>
					<div>
						<h3 className="mb-1 font-semibold text-foreground">
							Posso usar para RPG de mesa?
						</h3>
						<p>
							Com certeza. O dado D6 é o mais usado em RPGs, seja sozinho ou em
							combinação (2d6, 3d6, etc.). O histórico de rolagens permite
							consultar os últimos resultados durante a partida.
						</p>
					</div>
					<div>
						<h3 className="mb-1 font-semibold text-foreground">
							Os dados ficam salvos em algum lugar?
						</h3>
						<p>
							Nenhum resultado é salvo em servidores. O histórico existe apenas
							durante a sessão atual no seu navegador. Ao fechar ou recarregar a
							página, os dados são perdidos propositalmente.
						</p>
					</div>
					<div>
						<h3 className="mb-1 font-semibold text-foreground">
							O que significa "streak"?
						</h3>
						<p>
							Streak é a maior sequência consecutiva do mesmo valor. Por
							exemplo, se você rolou 5, 5, 5, o streak é 3. Se depois veio um 2
							e depois outro 5, a sequência foi interrompida e o streak continua
							3.
						</p>
					</div>
					<div>
						<h3 className="mb-1 font-semibold text-foreground">
							Tem suporte para outros dados (D4, D8, D20)?
						</h3>
						<p>
							Por enquanto esta ferramenta oferece apenas o D6 clássico. Estamos
							avaliando adicionar suporte para dados poliedrais (D4, D8, D10,
							D12, D20) em versões futuras.
						</p>
					</div>
				</div>
			</section>
		</>
	);
}

export default function GirarDadoPage() {
	return (
		<PageLayout
			maxWidth="1280"
			toolHref="/ferramentas/girar-dado"
			title="Girar Dado"
			description="Role um dado D6 virtual com animação 3D realista. Ideal para RPG, jogos de tabuleiro, sorteios e decisões aleatórias."
			relatedTools={<RelatedTools currentHref="/ferramentas/girar-dado" />}
			extraContent={<SeoContent />}
		>
			<DiceRoller />
		</PageLayout>
	);
}
