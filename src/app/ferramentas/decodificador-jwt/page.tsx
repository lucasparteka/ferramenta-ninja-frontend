import type { Metadata } from "next";
import { PageLayout } from "@/components/shared/page-layout";
import { RelatedTools } from "@/components/shared/related-tools";
import { JWTDecoder } from "@/components/tools/jwt-decoder/jwt-decoder";

export const metadata: Metadata = {
  title: "Decodificador JWT Online Grátis | Ferramenta Ninja",
  description:
    "Decodifique tokens JWT diretamente no navegador. Visualize header, payload e assinatura. 100% client-side, sem enviar dados ao servidor.",
  openGraph: {
    images: [
      {
        url: `/api/og?title=Decodificador%20JWT%20Online%20Gr%C3%A1tis%20%7C%20Ferramenta%20Ninja`,
        width: 1200,
        height: 630,
      },
    ],
  },
  keywords: [
    "decodificador jwt",
    "jwt decoder",
    "json web token",
    "jwt online",
    "decodificar jwt",
    "jwt header payload",
    "jwt claims",
  ],

  twitter: {
    card: "summary_large_image",
    images: [
      `/api/og?title=Decodificador%20JWT%20Online%20Gr%C3%A1tis%20%7C%20Ferramenta%20Ninja`,
    ],
  },
};

function SeoContent() {
  return (
    <>
      <section>
        <h2 className="mb-4 text-xl font-semibold text-foreground">
          O que é um JWT?
        </h2>
        <p>
          JSON Web Token (JWT) é um padrão aberto (RFC 7519) para transmitir
          informações de forma segura entre partes como um objeto JSON. É
          amplamente usado em autenticação e autorização — ao fazer login, o
          servidor retorna um JWT que você inclui nas requisições seguintes para
          provar sua identidade.
        </p>
        <p className="mt-3">
          Um JWT é composto de três partes separadas por pontos:{" "}
          <strong>Header</strong> (algoritmo e tipo), <strong>Payload</strong>{" "}
          (dados/claims) e <strong>Assinatura</strong> (garante que o token não
          foi alterado). As duas primeiras partes são codificadas em Base64URL e
          podem ser decodificadas sem chave. A assinatura, porém, requer a chave
          secreta do servidor para ser verificada.
        </p>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-foreground">
          É seguro colar meu token aqui?
        </h2>
        <p>
          Sim. Toda a decodificação acontece localmente no seu navegador —
          nenhum token ou dado é enviado para servidores externos. O código usa
          apenas APIs nativas do JavaScript (
          <code className="font-mono text-sm">atob()</code> e{" "}
          <code className="font-mono text-sm">JSON.parse()</code>) e não faz
          nenhuma requisição de rede.
        </p>
        <p className="mt-3">
          Dito isso, tokens de produção são credenciais sensíveis. Prefira usar
          tokens de ambiente de desenvolvimento para testes. Se precisar
          inspecionar um token de produção, verifique se ele já expirou — tokens
          expirados não podem ser usados para autenticação.
        </p>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-foreground">
          Perguntas frequentes
        </h2>
        <div className="space-y-6">
          <div>
            <h3 className="mb-1 font-semibold text-foreground">
              O que são as claims do payload?
            </h3>
            <p>
              Claims são os campos dentro do payload do JWT. Há claims
              registradas (padrão da especificação) e claims personalizadas. As
              mais comuns são:
            </p>
            <ul className="mt-2 space-y-1 list-disc list-inside text-muted-foreground">
              <li>
                <code className="font-mono text-sm">sub</code> — subject, o ID
                do usuário
              </li>
              <li>
                <code className="font-mono text-sm">iat</code> — issued at,
                quando o token foi emitido
              </li>
              <li>
                <code className="font-mono text-sm">exp</code> — expiration,
                quando o token expira
              </li>
              <li>
                <code className="font-mono text-sm">iss</code> — issuer, quem
                emitiu o token
              </li>
              <li>
                <code className="font-mono text-sm">aud</code> — audience, para
                quem o token é destinado
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-1 font-semibold text-foreground">
              Por que a assinatura não é decodificada?
            </h3>
            <p>
              A assinatura é um hash criptográfico (ex: HMAC-SHA256) gerado com
              uma chave secreta que só o servidor conhece. Ela não é um JSON nem
              texto legível — é um conjunto de bytes binários codificados em
              Base64URL. Verificar a assinatura requereria a chave secreta, que
              nunca deve ser exposta no cliente.
            </p>
          </div>
          <div>
            <h3 className="mb-1 font-semibold text-foreground">
              O que fazer quando o token está expirado?
            </h3>
            <p>
              Tokens expirados precisam ser renovados. Dependendo da
              implementação, você pode usar um refresh token para obter um novo
              JWT sem precisar fazer login novamente. Consulte a documentação da
              API que você está usando.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default function JWTDecoderPage() {
  return (
    <PageLayout
      maxWidth="1536"
      toolHref="/ferramentas/decodificador-jwt"
      title="Decodificador JWT"
      description="Decodifique tokens JWT e visualize header, payload e assinatura. 100% client-side, sem enviar dados ao servidor."
      relatedTools={
        <RelatedTools currentHref="/ferramentas/decodificador-jwt" />
      }
      extraContent={<SeoContent />}
    >
      <JWTDecoder />
    </PageLayout>
  );
}
