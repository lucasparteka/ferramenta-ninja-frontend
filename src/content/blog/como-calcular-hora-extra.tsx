import Link from "next/link";
import type { BlogPost } from "@/lib/data/blog-posts";

const meta = {
	slug: "como-calcular-hora-extra",
	title: "Como calcular hora extra: regras da CLT e exemplos práticos",
	description:
		"Percentuais de 50% e 100%, divisor de horas, DSR, banco de horas e impacto no 13º e nas férias. Guia completo com exemplo passo a passo.",
	publishedAt: "2026-05-21",
	updatedAt: "2026-05-21",
	author: "Equipe Ferramenta Ninja",
	category: "Trabalhista",
	relatedTools: ["/ferramentas/calculadora-de-hora-extra"],
};

const H2 = "mb-3 mt-10 text-2xl font-bold text-foreground";
const H3 = "mb-2 mt-6 text-lg font-semibold text-foreground";
const TABLE = "my-4 w-full border-collapse text-sm";
const TH =
	"border border-border bg-muted px-3 py-2 text-left font-semibold text-foreground";
const TD = "border border-border px-3 py-2 text-foreground";

function PostBody() {
	return (
		<>
			<p>
				Você ficou duas horas além do horário em alguns dias da semana. No
				contracheque, o valor das extras aparece, mas não bate com o que você
				esperava. Isso acontece com mais frequência do que parece, e quase
				sempre por erro no cálculo.
			</p>
			<p>
				Hora extra envolve mais do que aplicar um percentual sobre o salário.
				Tem divisor de horas, reflexo no DSR, e quando a situação é habitual,
				o valor entra também no 13º, nas férias e no FGTS.
			</p>

			<h2 className={H2}>O que a CLT diz sobre hora extra</h2>
			<p>
				A jornada padrão CLT é de 8 horas diárias e 44 horas semanais (art.
				58). O art. 59 permite acrescentar até 2 horas extras por dia,
				mediante acordo individual escrito, convenção coletiva ou acordo
				coletivo. A jornada diária total, portanto, não pode ultrapassar 10
				horas.
			</p>
			<p>
				Hora extra habitual e esporádica são iguais para fins de pagamento:
				as duas devem ser remuneradas com o adicional correto. A diferença
				só aparece nos reflexos sobre 13º, férias e FGTS.
			</p>
			<p>
				A Constituição Federal (art. 7º, XVI) garante o adicional mínimo de
				50% sobre a hora normal. Convenções coletivas de determinadas
				categorias fixam percentuais maiores, então vale checar o acordo da
				sua categoria antes de fechar o cálculo.
			</p>

			<h2 className={H2}>Percentuais: quando é 50% e quando é 100%</h2>
			<p>
				O adicional de 50% se aplica às horas extras realizadas em dias úteis,
				de segunda a sábado. Para domingos e feriados sem folga compensatória,
				o mínimo sobe para 100%.
			</p>
			<table className={TABLE}>
				<thead>
					<tr>
						<th className={TH}>Dia do trabalho</th>
						<th className={TH}>Adicional mínimo</th>
						<th className={TH}>Fórmula</th>
					</tr>
				</thead>
				<tbody>
					<tr>
						<td className={TD}>Dias úteis (segunda a sábado)</td>
						<td className={TD}>50%</td>
						<td className={TD}>hora normal × 1,5</td>
					</tr>
					<tr>
						<td className={TD}>Domingo ou feriado (sem folga)</td>
						<td className={TD}>100%</td>
						<td className={TD}>hora normal × 2,0</td>
					</tr>
					<tr>
						<td className={TD}>Hora extra noturna (22h às 5h)</td>
						<td className={TD}>50% + 20% noturno</td>
						<td className={TD}>hora noturna × 1,5</td>
					</tr>
				</tbody>
			</table>
			<p className="text-sm text-muted-foreground">
				A hora noturna tem valor próprio: a CLT (art. 73) determina que cada
				hora trabalhada entre 22h e 5h equivale a 52 minutos e 30 segundos
				para fins de cômputo. Na prática, o divisor usado no cálculo já
				incorpora essa redução.
			</p>

			<h2 className={H2}>Como encontrar o valor da hora normal</h2>
			<p>
				Divida o salário mensal pelo número de horas mensais contratadas. O
				divisor varia conforme a jornada:
			</p>
			<table className={TABLE}>
				<thead>
					<tr>
						<th className={TH}>Jornada semanal</th>
						<th className={TH}>Divisor</th>
						<th className={TH}>Exemplo com R$ 3.300</th>
					</tr>
				</thead>
				<tbody>
					<tr>
						<td className={TD}>44 horas (mais comum, CLT geral)</td>
						<td className={TD}>220</td>
						<td className={TD}>R$ 3.300 ÷ 220 = R$ 15,00</td>
					</tr>
					<tr>
						<td className={TD}>40 horas (ex.: setor público)</td>
						<td className={TD}>200</td>
						<td className={TD}>R$ 3.300 ÷ 200 = R$ 16,50</td>
					</tr>
					<tr>
						<td className={TD}>36 horas (algumas categorias)</td>
						<td className={TD}>180</td>
						<td className={TD}>R$ 3.300 ÷ 180 = R$ 18,33</td>
					</tr>
				</tbody>
			</table>
			<p>
				Usar o divisor errado é um dos erros mais comuns nas folhas de
				pagamento. Um trabalhador com jornada de 36 horas que tem suas extras
				calculadas pelo divisor 220 recebe menos do que tem direito.
			</p>

			<h2 className={H2}>
				Cálculo passo a passo: exemplo com R$ 3.300 e 10 horas extras
			</h2>
			<p>
				Carla trabalha com carteira assinada, recebe R$ 3.300 por mês e tem
				jornada de 44 horas semanais. Em determinado mês, ficou 2 horas além
				do horário em 5 dias, totalizando 10 horas extras em dias úteis. O mês
				tem 22 dias úteis e 5 domingos ou feriados.
			</p>

			<h3 className={H3}>Passo 1: Valor da hora normal</h3>
			<p>R$ 3.300 ÷ 220 = R$ 15,00.</p>

			<h3 className={H3}>Passo 2: Valor da hora extra (50%)</h3>
			<p>R$ 15,00 × 1,5 = R$ 22,50.</p>

			<h3 className={H3}>Passo 3: Total de horas extras</h3>
			<p>10 horas × R$ 22,50 = R$ 225,00.</p>

			<h3 className={H3}>Passo 4: Reflexo no DSR</h3>
			<p>
				Horas extras habituais integram o Descanso Semanal Remunerado (Súmula
				172 TST). A fórmula é: total de extras do mês dividido pelos dias
				úteis, multiplicado pelos domingos e feriados:
			</p>
			<p>
				(R$ 225,00 ÷ 22) × 5 = R$ 10,23 × 5 = <strong>R$ 51,14</strong>.
			</p>

			<h3 className={H3}>Passo 5: Composição do contracheque</h3>
			<table className={TABLE}>
				<tbody>
					<tr>
						<td className={TD}>Salário base</td>
						<td className={TD}>R$ 3.300,00</td>
					</tr>
					<tr>
						<td className={TD}>Horas extras (10h × R$ 22,50)</td>
						<td className={TD}>R$ 225,00</td>
					</tr>
					<tr>
						<td className={TD}>DSR sobre horas extras</td>
						<td className={TD}>R$ 51,14</td>
					</tr>
					<tr>
						<td className={TD}>
							<strong>Total bruto</strong>
						</td>
						<td className={TD}>
							<strong>R$ 3.576,14</strong>
						</td>
					</tr>
				</tbody>
			</table>

			<h3 className={H3}>Passo 6: INSS</h3>
			<p>
				O INSS incide sobre o total bruto, incluindo horas extras e DSR. Para
				R$ 3.576,14 (terceira faixa, alíquota 12%):
			</p>
			<p>R$ 3.576,14 × 12% − R$ 111,40 = R$ 429,14 − R$ 111,40 = <strong>R$ 317,74</strong>.</p>

			<h3 className={H3}>Passo 7: IRRF</h3>
			<p>
				Em 2026, rendimento total mensal de até R$ 5.000 está isento de
				Imposto de Renda na fonte. Como o total bruto de Carla é R$ 3.576,14,
				o IRRF é <strong>R$ 0,00</strong>.
			</p>
			<p className="text-sm text-muted-foreground">
				Para quem recebe acima de R$ 5.000/mês (incluindo horas extras), o
				IRRF aplica a tabela progressiva normal. A alíquota mais alta é 27,5%
				sobre a base de cálculo (salário bruto menos INSS), com parcela a
				deduzir de R$ 908,73.
			</p>

			<h3 className={H3}>Passo 8: Salário líquido</h3>
			<p>
				R$ 3.576,14 − R$ 317,74 − R$ 0,00 = <strong>R$ 3.258,40</strong>.
			</p>
			<p className="text-sm text-muted-foreground">
				Use a{" "}
				<Link
					href="/ferramentas/calculadora-de-hora-extra"
					className="text-primary underline"
				>
					calculadora de hora extra
				</Link>{" "}
				para simular cenários com diferentes percentuais, dias trabalhados e
				jornadas contratuais.
			</p>

			<h2 className={H2}>Tabela INSS 2026</h2>
			<p>
				O desconto de INSS é progressivo: cada faixa do salário recebe sua
				alíquota própria, não o salário todo.
			</p>
			<table className={TABLE}>
				<thead>
					<tr>
						<th className={TH}>Faixa salarial (bruto)</th>
						<th className={TH}>Alíquota</th>
						<th className={TH}>Parcela a deduzir</th>
					</tr>
				</thead>
				<tbody>
					<tr>
						<td className={TD}>Até R$ 1.621,00</td>
						<td className={TD}>7,5%</td>
						<td className={TD}>sem dedução</td>
					</tr>
					<tr>
						<td className={TD}>R$ 1.621,01 a R$ 2.902,84</td>
						<td className={TD}>9%</td>
						<td className={TD}>R$ 24,32</td>
					</tr>
					<tr>
						<td className={TD}>R$ 2.902,85 a R$ 4.354,27</td>
						<td className={TD}>12%</td>
						<td className={TD}>R$ 111,40</td>
					</tr>
					<tr>
						<td className={TD}>R$ 4.354,28 a R$ 8.475,55</td>
						<td className={TD}>14%</td>
						<td className={TD}>R$ 198,49</td>
					</tr>
				</tbody>
			</table>
			<p className="text-sm text-muted-foreground">
				Fórmula simplificada: (total bruto × alíquota da faixa) − parcela a
				deduzir. O teto de contribuição ao INSS em 2026 é R$ 8.475,55.
			</p>

			<h2 className={H2}>DSR: por que as horas extras aumentam mais o salário</h2>
			<p>
				O DSR é o pagamento pelos domingos e feriados em que o trabalhador
				não trabalha. A Lei 605/1949 e a Súmula 172 do TST determinam que
				horas extras habituais refletem sobre esses dias, aumentando o valor
				recebido no mês.
			</p>
			<p>
				Quem faz horas extras com regularidade tem média de ganho semanal
				acima do salário-base. Os domingos e feriados devem ser pagos com
				base nessa média, não no contratual puro.
			</p>
			<p>
				Quando o mês tem percentuais diferentes (por exemplo, 10 horas a 50%
				e 4 horas a 100%), o DSR precisa ser calculado separadamente para cada
				grupo, com seus respectivos valores de hora extra.
			</p>

			<h2 className={H2}>Banco de horas: quando a hora extra vira folga</h2>
			<p>
				Em vez de pagar as horas extras em dinheiro, o empregador pode
				compensá-las com folgas. O prazo depende do tipo de acordo:
			</p>
			<ul className="list-disc space-y-2 pl-6 text-muted-foreground">
				<li>
					Acordo individual escrito: compensação em até 6 meses (art. 59,
					§5º, com redação da Reforma Trabalhista).
				</li>
				<li>
					Acordo ou convenção coletiva: o prazo pode chegar a 12 meses.
				</li>
				<li>
					Compensação dentro do mesmo mês: pode ser feita por acordo verbal,
					sem necessidade de documento escrito.
				</li>
			</ul>
			<p>
				Se o prazo vencer sem a folga concedida, as horas passam a ser devidas
				em dinheiro com o adicional de 50%. O banco não quita nada por si só.
			</p>

			<h2 className={H2}>Reflexos em outras verbas trabalhistas</h2>
			<p>
				Horas extras habituais aparecem em outras verbas além do contracheque
				mensal:
			</p>

			<h3 className={H3}>13º salário</h3>
			<p>
				A média das horas extras recebidas nos meses do ano integra a base de
				cálculo do 13º. Se você fez horas extras em 8 meses do ano, a média
				desses valores compõe o valor bruto do décimo terceiro.
			</p>

			<h3 className={H3}>Férias</h3>
			<p>
				A média das horas extras habituais durante o período aquisitivo (12
				meses) integra o salário de férias, incluindo o terço constitucional.
			</p>

			<h3 className={H3}>FGTS</h3>
			<p>
				O FGTS de 8% incide sobre toda remuneração de natureza salarial,
				incluindo horas extras e o reflexo no DSR.
			</p>

			<h3 className={H3}>Rescisão</h3>
			<p>
				Na rescisão sem justa causa, a média das horas extras habituais integra
				o cálculo do saldo de salário, aviso prévio indenizado e demais verbas
				rescisórias. Extras esporádicas não entram nessa conta.
			</p>

			<h2 className={H2}>Limites e restrições</h2>
			<p>
				Nenhum acordo individual ou coletivo consegue ultrapassar estes
				limites:
			</p>
			<ul className="list-disc space-y-2 pl-6 text-muted-foreground">
				<li>
					Máximo de 2 horas extras por dia, independentemente do acordo (art.
					59 caput).
				</li>
				<li>
					Jornada diária total não pode ultrapassar 10 horas.
				</li>
				<li>
					Gestantes estão proibidas de fazer horas extras (CLT art. 373), salvo
					convenção coletiva específica que autorize com segurança.
				</li>
				<li>
					Menores de 18 anos não podem trabalhar em horas extras (CLT art.
					413), salvo força maior com autorização do responsável legal.
				</li>
				<li>
					Trabalhadores em atividades insalubres só podem fazer horas extras com
					autorização do Ministério do Trabalho e Emprego.
				</li>
			</ul>

			<h2 className={H2}>Erros comuns</h2>
			<ul className="list-disc space-y-2 pl-6 text-muted-foreground">
				<li>
					Usar o divisor 220 para quem tem jornada contratual de 36 ou 40
					horas. O divisor deve corresponder à jornada contratada, não à jornada
					padrão CLT.
				</li>
				<li>
					Não incluir o reflexo no DSR. Muitas empresas pagam as extras e
					ignoram o cálculo do descanso, gerando passivo trabalhista.
				</li>
				<li>
					Calcular o valor da hora extra sobre o salário líquido em vez do
					bruto. A base de cálculo é sempre o salário contratual bruto.
				</li>
				<li>
					Não incluir adicionais habituais (noturno, periculosidade,
					insalubridade) na base de cálculo. A Súmula 264 do TST determina que
					esses adicionais integram a remuneração e devem compor a base da hora
					extra.
				</li>
				<li>
					Tratar banco de horas como cancelamento de horas extras. O banco só
					quita a obrigação se as folgas forem efetivamente concedidas dentro
					do prazo acordado.
				</li>
			</ul>

			<h2 className={H2}>Perguntas frequentes</h2>

			<h3 className={H3}>Posso me recusar a fazer horas extras?</h3>
			<p>
				Em regra, sim. O empregado não é obrigado a fazer horas extras além
				das 2 horas diárias permitidas, e mesmo dentro desse limite há
				controvérsia sobre obrigatoriedade sem previsão contratual ou
				convencional. As exceções são casos de força maior e de necessidade
				imperiosa para a empresa, previstos no art. 61 da CLT, mas nesses
				casos também há limites e o adicional é devido.
			</p>

			<h3 className={H3}>Hora extra em sábado é 50% ou 100%?</h3>
			<p>
				Depende do contrato. Para quem tem jornada de 44 horas semanais
				distribuída de segunda a sábado, o sábado é dia útil e o adicional é
				de 50%. Para quem tem jornada de 40 horas em 5 dias, o sábado é dia
				de descanso. Nesse caso, trabalhar no sábado pode equivaler a trabalho
				em domingo: 100%. Verifique a distribuição de jornada prevista no
				contrato e na convenção coletiva.
			</p>

			<h3 className={H3}>Hora extra integra o FGTS?</h3>
			<p>
				Integra. O FGTS de 8% incide sobre toda remuneração de natureza
				salarial, incluindo horas extras e o reflexo no DSR. O depósito
				aparece na conta vinculada do trabalhador.
			</p>

			<h3 className={H3}>Banco de horas pode ser desfeito depois de fechado?</h3>
			<p>
				O acordo de banco de horas pode ser rescindido por acordo entre as
				partes. Se o empregado for dispensado antes de compensar as horas, o
				saldo positivo (horas que ele fez e não compensou) deve ser pago com o
				adicional de 50%. O saldo negativo (horas que ele compensou mas ainda
				não tinha feito) não pode ser descontado na rescisão.
			</p>

			<h3 className={H3}>Hora extra habitual integra as férias e o 13º?</h3>
			<p>
				Integra as duas. A jurisprudência do TST é firme nisso: horas extras
				pagas com habitualidade compõem a média de remuneração usada para
				calcular férias (com terço constitucional) e 13º salário. Extras
				esporádicas geralmente ficam de fora por não caracterizar habitualidade.
			</p>

			<h3 className={H3}>Como calcular hora extra de quem recebe por comissão?</h3>
			<p>
				Para comissionados, a base de cálculo da hora extra usa a média das
				comissões recebidas nos últimos 12 meses, dividida pelo divisor
				correspondente à jornada contratada. O adicional de 50% ou 100% incide
				sobre esse valor médio por hora.
			</p>
		</>
	);
}

export const post: BlogPost = {
	...meta,
	Component: PostBody,
};
