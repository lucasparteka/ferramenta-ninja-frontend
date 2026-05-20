import type { Metadata } from "next";
import { PageLayout } from "@/components/shared/page-layout";
import { RelatedTools } from "@/components/shared/related-tools";
import { ColorConverter } from "@/components/tools/color-converter/color-converter";

export const metadata: Metadata = {
  title: "Conversor de Cores Online Grátis | Ferramenta Ninja",
  description:
    "Converta cores entre HEX, RGB, HSL, HSV, HWB, CMYK, LAB, LCH, OKLAB, OKLCH e XYZ instantaneamente. Preview em tempo real, edite qualquer formato e copie o código CSS. Sem cadastro.",
  openGraph: {
    images: [
      {
        url: `/api/og?title=Conversor%20de%20Cores%20Online%20Gr%C3%A1tis%20%7C%20Ferramenta%20Ninja`,
        width: 1200,
        height: 630,
      },
    ],
  },
  keywords: [
    "conversor de cores",
    "hex to rgb",
    "rgb to hsl",
    "color converter online",
    "cmyk converter",
    "oklch css",
    "oklab css",
    "formato lab cor",
    "conversor hex rgb",
    "conversor hsl",
    "cores css nível 4",
  ],

  twitter: {
    card: "summary_large_image",
    images: [
      `/api/og?title=Conversor%20de%20Cores%20Online%20Gr%C3%A1tis%20%7C%20Ferramenta%20Ninja`,
    ],
  },
};

function SeoContent() {
  return (
    <>
      <section>
        <h2 className="mb-4 text-xl font-semibold text-foreground">
          Quais formatos de cor este conversor suporta?
        </h2>
        <p>
          O conversor aceita qualquer cor e exibe o resultado em onze formatos
          diferentes, todos atualizados em tempo real conforme você seleciona ou
          digita uma cor.
        </p>
        <ul className="mt-4 space-y-2 list-disc list-inside text-muted-foreground">
          <li>
            <strong className="text-foreground">HEX</strong> — o formato mais
            usado em desenvolvimento web. Representado como seis caracteres
            hexadecimais precedidos de{" "}
            <code className="font-mono text-sm">#</code>. Exemplo:{" "}
            <code className="font-mono text-sm">#3B82F6</code>.
          </li>
          <li>
            <strong className="text-foreground">RGB</strong> — define a cor pela
            quantidade de vermelho, verde e azul, cada canal de 0 a 255. Padrão
            nativo de monitores e telas digitais.
          </li>
          <li>
            <strong className="text-foreground">HSL</strong> — organiza a cor
            por matiz (0 a 360°), saturação e luminosidade. É o formato mais
            intuitivo para ajustar cores no CSS, com suporte amplo em todos os
            navegadores.
          </li>
          <li>
            <strong className="text-foreground">HSV</strong> — similar ao HSL,
            mas usa valor no lugar de luminosidade. É o modelo adotado por
            editores de imagem como Photoshop, GIMP e Figma no seletor de cores.
          </li>
          <li>
            <strong className="text-foreground">HWB</strong> — descreve a cor
            pela quantidade de branco e preto misturados ao matiz. Faz parte do
            CSS nível 4 e é considerado mais intuitivo que o HSL para quem pensa
            em misturas de tinta.
          </li>
          <li>
            <strong className="text-foreground">CMYK</strong> — o padrão da
            impressão gráfica. Usa ciano, magenta, amarelo e preto para
            reproduzir cores em papel. Essencial para trabalhos enviados para
            gráficas.
          </li>
          <li>
            <strong className="text-foreground">LAB</strong> — um espaço de cor
            perceptualmente uniforme, onde a distância numérica entre dois
            valores corresponde à diferença visual percebida pelos olhos
            humanos. Muito usado em design e ciência da cor.
          </li>
          <li>
            <strong className="text-foreground">LCH</strong> — é o LAB expresso
            em coordenadas polares: luminosidade, croma e matiz. Facilita criar
            paletas com luminosidade consistente sem alterar a vivacidade da
            cor.
          </li>
          <li>
            <strong className="text-foreground">OKLAB</strong> — uma versão
            aprimorada do LAB, com distribuição perceptual mais precisa. Nativo
            no CSS moderno com a função{" "}
            <code className="font-mono text-sm">oklab()</code>.
          </li>
          <li>
            <strong className="text-foreground">OKLCH</strong> — o OKLAB em
            coordenadas polares. É o formato recomendado para design systems
            modernos em CSS nível 4, por permitir variar luminosidade e croma de
            forma previsível. Suportado em todos os navegadores atuais.
          </li>
          <li>
            <strong className="text-foreground">XYZ</strong> — um espaço de cor
            absoluto baseado na percepção humana de luz. É a base matemática
            usada internamente para converter entre LAB, OKLAB e outros espaços
            de cor.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-foreground">
          Quando usar cada formato?
        </h2>
        <p>A escolha do formato depende do contexto em que a cor será usada.</p>
        <div className="mt-4 space-y-4 text-muted-foreground">
          <div>
            <h3 className="mb-1 font-semibold text-foreground">
              Para desenvolvimento web e CSS
            </h3>
            <p>
              HEX é a escolha tradicional para cores fixas. HSL facilita ajustes
              de luminosidade e saturação diretamente no código. Para projetos
              que usam CSS nível 4, OKLCH oferece a melhor previsibilidade ao
              gerar variações de uma mesma cor, como tons de botões ou estados
              de hover.
            </p>
          </div>
          <div>
            <h3 className="mb-1 font-semibold text-foreground">
              Para impressão gráfica
            </h3>
            <p>
              CMYK é o formato exigido pela maioria das gráficas. Ao converter
              uma cor de tela para impressão, use este conversor para obter os
              valores CMYK correspondentes e verificar se a cor é reproduzível
              em papel.
            </p>
          </div>
          <div>
            <h3 className="mb-1 font-semibold text-foreground">
              Para editores de imagem
            </h3>
            <p>
              HSV é o modelo nativo do seletor de cores do Photoshop e do GIMP.
              Se você trabalha com ambos e precisa replicar uma cor do código no
              editor, converta para HSV e insira os valores diretamente.
            </p>
          </div>
          <div>
            <h3 className="mb-1 font-semibold text-foreground">
              Para design systems e paletas consistentes
            </h3>
            <p>
              LAB, LCH, OKLAB e OKLCH são espaços perceptualmente uniformes. Ao
              criar uma paleta, manter a mesma luminosidade em OKLCH entre
              diferentes matizes garante que todas as cores pareçam igualmente
              brilhantes para o olho humano, algo que HEX e RGB não permitem
              fazer de forma intuitiva.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-foreground">
          Perguntas frequentes
        </h2>
        <div className="space-y-6">
          <div>
            <h3 className="mb-1 font-semibold text-foreground">
              Como converter uma cor HEX para RGB?
            </h3>
            <p>
              Selecione o modelo HEX no campo de entrada, cole o valor como{" "}
              <code className="font-mono text-sm">#3B82F6</code> e o campo RGB
              na saída atualiza automaticamente. Clique em Copiar ao lado do
              formato desejado.
            </p>
          </div>
          <div>
            <h3 className="mb-1 font-semibold text-foreground">
              O que é OKLCH e por que usar no CSS?
            </h3>
            <p>
              OKLCH é um formato de cor do CSS nível 4 que descreve
              luminosidade, croma e matiz de forma perceptualmente uniforme.
              Isso significa que aumentar a luminosidade em 10 pontos produz uma
              variação visual previsível, independente do matiz. É o formato
              ideal para criar escalas de cor consistentes em design systems.
            </p>
          </div>
          <div>
            <h3 className="mb-1 font-semibold text-foreground">
              Qual a diferença entre LAB e OKLAB?
            </h3>
            <p>
              Ambos são espaços perceptualmente uniformes, mas OKLAB foi criado
              para corrigir imprecisões do LAB em cores altamente saturadas,
              especialmente azuis e roxos. Para uso em CSS moderno, OKLAB e
              OKLCH são as opções recomendadas por apresentarem menor distorção
              perceptual.
            </p>
          </div>
          <div>
            <h3 className="mb-1 font-semibold text-foreground">
              Os dados são enviados para algum servidor?
            </h3>
            <p>
              Não. Toda a conversão acontece localmente no seu navegador usando
              matemática pura. Nenhuma cor ou dado é enviado para servidores
              externos.
            </p>
          </div>
          <div>
            <h3 className="mb-1 font-semibold text-foreground">
              Posso usar os valores CSS diretamente no meu projeto?
            </h3>
            <p>
              Sim. A seção "Para colar no CSS" exibe os valores prontos para
              uso, incluindo <code className="font-mono text-sm">color:</code>,{" "}
              <code className="font-mono text-sm">rgb()</code>,{" "}
              <code className="font-mono text-sm">hsl()</code>,{" "}
              <code className="font-mono text-sm">hwb()</code>,{" "}
              <code className="font-mono text-sm">lab()</code>,{" "}
              <code className="font-mono text-sm">lch()</code>,{" "}
              <code className="font-mono text-sm">oklab()</code> e{" "}
              <code className="font-mono text-sm">oklch()</code>. Clique em
              Copiar ao lado de qualquer formato para copiar o valor pronto para
              uso.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default function ColorConverterPage() {
  return (
    <PageLayout
      maxWidth="1400"
      toolHref="/ferramentas/conversor-de-cores"
      title="Conversor de cores"
      description="Converta entre HEX, RGB, HSL, HSV, HWB, CMYK, LAB, LCH, OKLAB, OKLCH e XYZ com preview em tempo real. Edite qualquer formato e copie o código CSS."
      relatedTools={
        <RelatedTools currentHref="/ferramentas/conversor-de-cores" />
      }
      extraContent={<SeoContent />}
    >
      <ColorConverter />
    </PageLayout>
  );
}
