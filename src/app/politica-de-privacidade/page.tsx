import type { Metadata } from "next";
import Link from "next/link";
import { StaticPage } from "@/components/shared/static-page";

const LAST_UPDATED = "25 de novembro de 2026";

export const metadata: Metadata = {
	title: "Política de Privacidade",
	description:
		"Como o Ferramenta Ninja trata seus dados: processamento local no navegador, publicidade do Google AdSense, cookies e seus direitos pela LGPD.",
	alternates: { canonical: "/politica-de-privacidade" },
	openGraph: {
		title: "Política de Privacidade — Ferramenta Ninja",
		description:
			"Tratamento de dados conforme LGPD. Processamento local no navegador.",
		url: "/politica-de-privacidade",
		type: "website",
	},
};

export default function PrivacidadePage() {
	return (
		<StaticPage
			title="Política de Privacidade"
			description="Como tratamos seus dados quando você usa o Ferramenta Ninja."
			breadcrumbLabel="Política de Privacidade"
			href="/politica-de-privacidade"
		>
			<p className="text-sm text-muted-foreground">
				Última atualização: {LAST_UPDATED}
			</p>

			<section>
				<h2 className="mb-3 text-xl font-bold text-foreground">
					1. Princípio fundamental
				</h2>
				<p>
					O Ferramenta Ninja foi desenhado para minimizar coleta de dados. A
					maior parte das ferramentas processa informações exclusivamente no seu
					navegador (client-side). Nada que você digita, cola ou envia em uma
					calculadora, gerador, validador ou conversor sai do seu computador.
				</p>
			</section>

			<section>
				<h2 className="mb-3 text-xl font-bold text-foreground">
					2. Dados que NÃO coletamos
				</h2>
				<ul className="list-disc space-y-2 pl-6 text-muted-foreground">
					<li>Cadastro de usuário (não há login)</li>
					<li>
						Conteúdo que você processa nas ferramentas (textos, planilhas, PDFs,
						imagens, valores)
					</li>
					<li>E-mail, telefone ou outros dados pessoais</li>
					<li>Histórico de uso individual associado a você</li>
				</ul>
				<p className="mt-3">
					Os anúncios exibidos no site são servidos pelo Google e podem usar
					cookies próprios, como descrito nas seções 5 e 6. O Google não tem
					acesso ao conteúdo que você processa nas ferramentas.
				</p>
			</section>

			<section>
				<h2 className="mb-3 text-xl font-bold text-foreground">
					3. Dados que coletamos
				</h2>
				<ul className="list-disc space-y-2 pl-6 text-muted-foreground">
					<li>
						<strong className="text-foreground">Registros técnicos</strong>:
						como qualquer site, nosso servidor pode registrar dados técnicos das
						requisições (endereço IP, data e hora, página acessada e navegador)
						para segurança e diagnóstico de falhas. Esses registros não são
						usados para identificar você nem compartilhados para fins
						comerciais.
					</li>
				</ul>
			</section>

			<section>
				<h2 className="mb-3 text-xl font-bold text-foreground">
					4. Ferramentas que fazem requisições externas
				</h2>
				<p>
					Algumas ferramentas precisam consultar APIs públicas (ex.: Consulta
					CEP, Consulta CNPJ, Tabela FIPE). Nesses casos, apenas o identificador
					consultado (CEP, CNPJ ou código) é enviado para a API pública
					correspondente. Nenhum dado adicional seu é incluído.
				</p>
			</section>

			<section>
				<h2 className="mb-3 text-xl font-bold text-foreground">
					5. Publicidade (Google AdSense)
				</h2>
				<p>
					O Ferramenta Ninja é gratuito e mantido por anúncios exibidos pelo
					Google AdSense. Sobre esses anúncios:
				</p>
				<ul className="mt-3 list-disc space-y-2 pl-6 text-muted-foreground">
					<li>
						Fornecedores terceiros, incluindo o Google, usam cookies para exibir
						anúncios com base em visitas anteriores do usuário a este e a outros
						sites.
					</li>
					<li>
						Com o uso de cookies de publicidade, o Google e seus parceiros podem
						exibir anúncios com base nas suas visitas a este site e/ou a outros
						sites na internet.
					</li>
					<li>
						Você pode desativar a publicidade personalizada nas{" "}
						<a
							href="https://adssettings.google.com"
							target="_blank"
							rel="noopener noreferrer"
							className="text-primary underline"
						>
							Configurações de anúncios do Google
						</a>
						. Também é possível desativar cookies de publicidade personalizada
						de outros fornecedores em{" "}
						<a
							href="https://www.aboutads.info/choices/"
							target="_blank"
							rel="noopener noreferrer"
							className="text-primary underline"
						>
							aboutads.info
						</a>
						.
					</li>
					<li>
						Saiba mais sobre{" "}
						<a
							href="https://policies.google.com/technologies/partner-sites"
							target="_blank"
							rel="noopener noreferrer"
							className="text-primary underline"
						>
							como o Google usa informações de sites que usam seus serviços
						</a>
						.
					</li>
				</ul>
			</section>

			<section>
				<h2 className="mb-3 text-xl font-bold text-foreground">
					6. Cookies e armazenamento local
				</h2>
				<ul className="list-disc space-y-2 pl-6 text-muted-foreground">
					<li>
						<strong className="text-foreground">Preferências locais</strong>:
						tema (claro/escuro) e o último estado de algumas ferramentas ficam
						salvos apenas no seu navegador (cookies técnicos e armazenamento
						local) e não são enviados para nós.
					</li>
					<li>
						<strong className="text-foreground">Cookies de publicidade</strong>:
						definidos pelo Google e parceiros para exibir anúncios, medir seu
						desempenho e evitar fraudes, conforme a seção 5.
					</li>
				</ul>
				<p className="mt-3">
					Você pode bloquear ou apagar cookies nas configurações do seu
					navegador. As ferramentas continuam funcionando normalmente; apenas os
					anúncios deixam de ser personalizados.
				</p>
			</section>

			<section>
				<h2 className="mb-3 text-xl font-bold text-foreground">
					7. Direitos do titular (LGPD)
				</h2>
				<p>
					A Lei Geral de Proteção de Dados (Lei 13.709/2018) garante a você,
					titular de dados, os direitos de confirmação, acesso, correção,
					anonimização, portabilidade, eliminação e revogação de consentimento.
					Nós praticamente não coletamos dados pessoais. Os dados usados para
					publicidade são tratados pelo Google como controlador independente, e
					você pode gerenciá-los pelas Configurações de anúncios do Google. Para
					qualquer solicitação relacionada ao Ferramenta Ninja, escreva para{" "}
					<Link href="/contato" className="text-primary underline">
						contato
					</Link>
					.
				</p>
			</section>

			<section>
				<h2 className="mb-3 text-xl font-bold text-foreground">
					8. Alterações nesta política
				</h2>
				<p>
					Podemos atualizar esta política para refletir mudanças no produto ou
					em obrigações legais. A data da última atualização aparece no topo
					desta página.
				</p>
			</section>
		</StaticPage>
	);
}
