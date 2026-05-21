import type { Metadata } from "next";
import { PageLayout } from "@/components/shared/page-layout";
import { RelatedTools } from "@/components/shared/related-tools";
import { RandomPicker } from "@/components/tools/random-picker/random-picker";

export const metadata: Metadata = {
	title: "Sorteio Online Grátis | Ferramenta Ninja",
	description:
		"Sorteie qualquer lista de forma justa e instantânea. Funciona no navegador, sem cadastro.",
	openGraph: {
		images: [
			{
				url: `/api/og?title=Sorteio%20Online%20Gr%C3%A1tis%20%7C%20Ferramenta%20Ninja`,
				width: 1200,
				height: 630,
			},
		],
	},

	twitter: {
		card: "summary_large_image",
		images: [
			`/api/og?title=Sorteio%20Online%20Gr%C3%A1tis%20%7C%20Ferramenta%20Ninja`,
		],
	},
};

function SeoContent() {
	return (
		<>
			<section>
				<h2 className="mb-4 text-xl font-semibold text-foreground">
					Como funciona o sorteio online?
				</h2>
				<p className="text-pretty">
					O processo é simples: adicione os itens que deseja sortear, defina
					quantos resultados quer obter e clique em <strong>Sortear</strong>. A
					ferramenta seleciona os vencedores de forma imparcial, sem nenhuma
					interferência.
				</p>
				<p className="mt-3 text-pretty">
					O algoritmo utilizado é o embaralhamento de Fisher-Yates, amplamente
					reconhecido por garantir que todas as combinações possíveis tenham a
					mesma probabilidade de ocorrer. A seleção é feita com{" "}
					<code>crypto.getRandomValues</code>, uma API de aleatoriedade
					criptograficamente segura disponível em todos os navegadores modernos.
				</p>
			</section>

			<section>
				<h2 className="mb-4 text-xl font-semibold text-foreground">
					O resultado é realmente aleatório?
				</h2>
				<p className="text-pretty">
					Sim. Diferente de métodos baseados em <code>Math.random</code>, que
					podem apresentar padrões previsíveis em algumas implementações, esta
					ferramenta utiliza <code>crypto.getRandomValues</code> para gerar
					valores verdadeiramente aleatórios. Isso garante que cada item tenha
					exatamente a mesma chance de ser sorteado.
				</p>
				<p className="mt-3 text-pretty">
					Todo o processamento acontece diretamente no seu navegador. Nenhum
					dado é enviado a servidores externos, o que elimina qualquer
					possibilidade de manipulação externa do resultado.
				</p>
			</section>

			<section>
				<h2 className="mb-4 text-xl font-semibold text-foreground">
					Casos de uso
				</h2>
				<div className="space-y-3">
					<p className="text-pretty">
						<strong className="text-foreground">Rifas e brindes:</strong>{" "}
						sorteie o vencedor de um prêmio entre uma lista de participantes de
						forma rápida e transparente.
					</p>
					<p className="text-pretty">
						<strong className="text-foreground">
							Sorteios em redes sociais:
						</strong>{" "}
						cole a lista de participantes de um concurso e sorteie o ganhador
						instantaneamente.
					</p>
					<p className="text-pretty">
						<strong className="text-foreground">Decisões em grupo:</strong> use
						o sorteador para decidir de forma neutra e sem discussões qualquer
						questão que precise de imparcialidade.
					</p>
					<p className="text-pretty">
						<strong className="text-foreground">Dinâmicas e jogos:</strong>{" "}
						sorteie duplas, times, ordens de apresentação ou qualquer divisão
						aleatória em eventos, aulas ou reuniões.
					</p>
				</div>
			</section>

			<section>
				<h2 className="mb-4 text-xl font-semibold text-foreground">
					Perguntas frequentes
				</h2>
				<div className="space-y-6">
					<div>
						<h3 className="mb-1 font-semibold text-foreground">
							Como fazer um sorteio?
						</h3>
						<p className="text-pretty">
							Adicione os itens um a um pelo campo de entrada ou importe um
							arquivo CSV. Escolha quantos resultados deseja obter e clique em{" "}
							<strong>Sortear</strong>. O resultado aparece imediatamente.
						</p>
					</div>
					<div>
						<h3 className="mb-1 font-semibold text-foreground">
							Posso sortear mais de um item?
						</h3>
						<p className="text-pretty">
							Sim. Ajuste a opção <strong>Vencedores</strong> na barra de
							configurações para o número desejado. Por padrão, cada item só
							pode ser sorteado uma vez.
						</p>
					</div>
					<div>
						<h3 className="mb-1 font-semibold text-foreground">
							O que faz o botão Refazer?
						</h3>
						<p className="text-pretty">
							O botão <strong>Refazer</strong> descarta o resultado atual sem
							registrá-lo no histórico, como se o sorteio não tivesse ocorrido.
							Use-o quando quiser ignorar o resultado e tentar novamente.
						</p>
					</div>
					<div>
						<h3 className="mb-1 font-semibold text-foreground">
							O que é Reiniciar sorteio?
						</h3>
						<p className="text-pretty">
							O botão <strong>Reiniciar sorteio</strong> apaga o histórico de
							sorteios realizados, mas mantém a lista de participantes intacta.
							Útil para começar uma nova rodada sem precisar remontar a lista.
						</p>
					</div>
					<div>
						<h3 className="mb-1 font-semibold text-foreground">
							Os dados inseridos são salvos?
						</h3>
						<p className="text-pretty">
							Não. Tudo acontece no seu navegador e os dados são descartados ao
							fechar ou atualizar a página. Nada é enviado a nenhum servidor.
						</p>
					</div>
				</div>
			</section>
		</>
	);
}

export default function SorteioOnlinePage() {
	return (
		<PageLayout
			maxWidth="1536"
			compact
			toolHref="/ferramentas/sorteio-online"
			title="Sorteio online"
			description="Sorteie qualquer lista de itens de forma justa e instantânea."
			relatedTools={<RelatedTools currentHref="/ferramentas/sorteio-online" />}
			extraContent={<SeoContent />}
		>
			<RandomPicker />
		</PageLayout>
	);
}
