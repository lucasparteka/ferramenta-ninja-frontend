/* eslint-disable */
const W = 1280;
const H = 720;

function App() {
  const wrap = (Comp) => (
    <div className="tool" style={{ width:'100%', height:'100%', overflow:'hidden' }}>
      <Comp />
    </div>
  );
  return (
    <DesignCanvas>
      <DCSection id="diff" title="Diferença de texto" subtitle="4 organizações para a ferramenta de text-diff">
        <DCArtboard id="diff-1" label="V1 · Split clássico + toolbar" width={W} height={H}>{wrap(DiffV1)}</DCArtboard>
        <DCArtboard id="diff-2" label="V2 · Rail de opções + diff unificado" width={W} height={H}>{wrap(DiffV2)}</DCArtboard>
        <DCArtboard id="diff-3" label="V3 · Entradas empilhadas + minimap" width={W} height={H}>{wrap(DiffV3)}</DCArtboard>
        <DCArtboard id="diff-4" label="V4 · Rio central conectando os textos" width={W} height={H}>{wrap(DiffV4)}</DCArtboard>
      </DCSection>

      <DCSection id="json" title="Formatador JSON" subtitle="4 organizações para o formatador de JSON">
        <DCArtboard id="json-1" label="V1 · Split entrada/saída + toolbar" width={W} height={H}>{wrap(JsonV1)}</DCArtboard>
        <DCArtboard id="json-2" label="V2 · Editor + árvore + barra-pílula" width={W} height={H}>{wrap(JsonV2)}</DCArtboard>
        <DCArtboard id="json-3" label="V3 · Editor full-width + drawer" width={W} height={H}>{wrap(JsonV3)}</DCArtboard>
        <DCArtboard id="json-4" label="V4 · Workbench 3 painéis + rail" width={W} height={H}>{wrap(JsonV4)}</DCArtboard>
      </DCSection>

      <DCSection id="sorteio" title="Sorteio online" subtitle="4 organizações para a ferramenta de sorteio">
        <DCArtboard id="sorteio-1" label="V1 · 3 colunas: lista · palco · histórico" width={W} height={H}>{wrap(SorteioV1)}</DCArtboard>
        <DCArtboard id="sorteio-2" label="V2 · Modos + palco + chip wall" width={W} height={H}>{wrap(SorteioV2)}</DCArtboard>
        <DCArtboard id="sorteio-3" label="V3 · Faixa numérica grande" width={W} height={H}>{wrap(SorteioV3)}</DCArtboard>
        <DCArtboard id="sorteio-4" label="V4 · Bento dashboard" width={W} height={H}>{wrap(SorteioV4)}</DCArtboard>
      </DCSection>

      <DCSection id="senha" title="Gerador de senha" subtitle="4 organizações para o gerador de senhas">
        <DCArtboard id="pw-1" label="V1 · Hero + grade de opções" width={W} height={H}>{wrap(PwV1)}</DCArtboard>
        <DCArtboard id="pw-2" label="V2 · Painel lateral + hero analítico" width={W} height={H}>{wrap(PwV2)}</DCArtboard>
        <DCArtboard id="pw-3" label="V3 · 3 candidatos lado a lado" width={W} height={H}>{wrap(PwV3)}</DCArtboard>
        <DCArtboard id="pw-4" label="V4 · Centrado e minimal" width={W} height={H}>{wrap(PwV4)}</DCArtboard>
      </DCSection>

      <DCSection id="tela" title="Manter tela ligada" subtitle="4 organizações para a ferramenta de wake-lock">
        <DCArtboard id="scr-1" label="V1 · Palco central + presets + log" width={W} height={H}>{wrap(ScrV1)}</DCArtboard>
        <DCArtboard id="scr-2" label="V2 · Switch gigante minimal" width={W} height={H}>{wrap(ScrV2)}</DCArtboard>
        <DCArtboard id="scr-3" label="V3 · Dashboard com timeline" width={W} height={H}>{wrap(ScrV3)}</DCArtboard>
        <DCArtboard id="scr-4" label="V4 · Dial central tipo timer" width={W} height={H}>{wrap(ScrV4)}</DCArtboard>
      </DCSection>

      <DCSection id="uteis" title="Calculadora de dias úteis" subtitle="4 organizações para o cálculo de dias úteis">
        <DCArtboard id="bd-1" label="V1 · Form · resultado · calendário" width={W} height={H}>{wrap(BdV1)}</DCArtboard>
        <DCArtboard id="bd-2" label="V2 · Fluxo horizontal + breakdown" width={W} height={H}>{wrap(BdV2)}</DCArtboard>
        <DCArtboard id="bd-3" label="V3 · Calendário grande + sidebar" width={W} height={H}>{wrap(BdV3)}</DCArtboard>
        <DCArtboard id="bd-4" label="V4 · Somar dias com régua visual" width={W} height={H}>{wrap(BdV4)}</DCArtboard>
      </DCSection>

      <DCSection id="fipe" title="Consulta tabela FIPE" subtitle="4 organizações para consulta de preço FIPE">
        <DCArtboard id="fipe-1" label="V1 · Stepper + hero do resultado" width={W} height={H}>{wrap(FipeV1)}</DCArtboard>
        <DCArtboard id="fipe-2" label="V2 · Dropdowns + gráfico histórico" width={W} height={H}>{wrap(FipeV2)}</DCArtboard>
        <DCArtboard id="fipe-3" label="V3 · Resultado tripartido" width={W} height={H}>{wrap(FipeV3)}</DCArtboard>
        <DCArtboard id="fipe-4" label="V4 · Comparação lado a lado" width={W} height={H}>{wrap(FipeV4)}</DCArtboard>
      </DCSection>

      <DCSection id="horas" title="Calculadora de horas trabalhadas" subtitle="4 organizações para cálculo de horas de trabalho">
        <DCArtboard id="wh-1" label="V1 · Entrada diária + tabela semanal" width={W} height={H}>{wrap(WhV1)}</DCArtboard>
        <DCArtboard id="wh-2" label="V2 · Timer ao vivo + timeline" width={W} height={H}>{wrap(WhV2)}</DCArtboard>
        <DCArtboard id="wh-3" label="V3 · Equação calculadora" width={W} height={H}>{wrap(WhV3)}</DCArtboard>
        <DCArtboard id="wh-4" label="V4 · Cards por dia da semana" width={W} height={H}>{wrap(WhV4)}</DCArtboard>
      </DCSection>

      <DCSection id="barcode" title="Gerador de código de barras" subtitle="4 organizações considerando EAN-13, Code128, QR, Code39, ITF, UPC-A, Data Matrix e PDF417">
        <DCArtboard id="bc-1" label="V1 · Hero + grade de formatos"           width={W} height={H}>{wrap(BcV1)}</DCArtboard>
        <DCArtboard id="bc-2" label="V2 · Lista de formatos + preview central" width={W} height={H}>{wrap(BcV2)}</DCArtboard>
        <DCArtboard id="bc-3" label="V3 · Galeria: mesmo dado em 8 formatos"   width={W} height={H}>{wrap(BcV3)}</DCArtboard>
        <DCArtboard id="bc-4" label="V4 · Geração em lote · tabela + etiquetas" width={W} height={H}>{wrap(BcV4)}</DCArtboard>
      </DCSection>

      <DCSection id="timestamp" title="Conversor de timestamp" subtitle="4 organizações para conversão Unix ↔ data humana">
        <DCArtboard id="ts-1" label="V1 · Input + grade de formatos"           width={W} height={H}>{wrap(TsV1)}</DCArtboard>
        <DCArtboard id="ts-2" label="V2 · Bidirecional Unix ↔ Data"            width={W} height={H}>{wrap(TsV2)}</DCArtboard>
        <DCArtboard id="ts-3" label="V3 · Grade de fusos horários"             width={W} height={H}>{wrap(TsV3)}</DCArtboard>
        <DCArtboard id="ts-4" label="V4 · Relógio ao vivo + presets + histórico" width={W} height={H}>{wrap(TsV4)}</DCArtboard>
      </DCSection>

      <DCSection id="jwt" title="Decodificador JWT" subtitle="4 organizações para inspeção de JSON Web Tokens">
        <DCArtboard id="jwt-1" label="V1 · Três colunas: header · payload · signature" width={W} height={H}>{wrap(JwtV1)}</DCArtboard>
        <DCArtboard id="jwt-2" label="V2 · Token + seções decodificadas"        width={W} height={H}>{wrap(JwtV2)}</DCArtboard>
        <DCArtboard id="jwt-3" label="V3 · Inspetor de claims + validações"     width={W} height={H}>{wrap(JwtV3)}</DCArtboard>
        <DCArtboard id="jwt-4" label="V4 · Comparar dois tokens (diff)"         width={W} height={H}>{wrap(JwtV4)}</DCArtboard>
      </DCSection>

      <DCSection id="resume" title="Criador de currículo" subtitle="3 organizações para a ferramenta de construção de currículo">
        <DCArtboard id="resume-1" label="V1 · Split clássico (form + A4 preview)"   width={W} height={H}>{wrap(ResumeV1)}</DCArtboard>
        <DCArtboard id="resume-2" label="V2 · WYSIWYG inline + rail de modelos"      width={W} height={H}>{wrap(ResumeV2)}</DCArtboard>
        <DCArtboard id="resume-3" label="V3 · Bento de blocos + dock de pré-visualização" width={W} height={H}>{wrap(ResumeV3)}</DCArtboard>
      </DCSection>

      <DCSection id="cardapio" title="Criador de cardápio para imprimir" subtitle="3 organizações para o editor de cardápio configurável">
        <DCArtboard id="cardapio-1" label="V1 · Editor estruturado + preview A4"        width={W} height={H}>{wrap(CardapioV1)}</DCArtboard>
        <DCArtboard id="cardapio-2" label="V2 · WYSIWYG inline no A4 + painel de estilo" width={W} height={H}>{wrap(CardapioV2)}</DCArtboard>
        <DCArtboard id="cardapio-3" label="V3 · Biblioteca de blocos + drop zones"        width={W} height={H}>{wrap(CardapioV3)}</DCArtboard>
      </DCSection>

      <DCSection id="signature" title="Assinatura de email" subtitle="3 organizações para o criador de assinatura (HTML / PNG)">
        <DCArtboard id="signature-1" label="V1 · Editor lateral + preview Gmail"           width={W} height={H}>{wrap(SignatureV1)}</DCArtboard>
        <DCArtboard id="signature-2" label="V2 · WYSIWYG inline + rail de modelos"          width={W} height={H}>{wrap(SignatureV2)}</DCArtboard>
        <DCArtboard id="signature-3" label="V3 · Wizard + previews multi-cliente"           width={W} height={H}>{wrap(SignatureV3)}</DCArtboard>
      </DCSection>

      <DCSection id="placa" title="Gerador de placa de carro" subtitle="3 organizações cobrindo modelo antigo e Mercosul">
        <DCArtboard id="placa-1" label="V1 · Placa única grande + formulário" width={W} height={H}>{wrap(PlacaV1)}</DCArtboard>
        <DCArtboard id="placa-2" label="V2 · Antigo vs Mercosul lado-a-lado"   width={W} height={H}>{wrap(PlacaV2)}</DCArtboard>
        <DCArtboard id="placa-3" label="V3 · Galeria e geração em lote"        width={W} height={H}>{wrap(PlacaV3)}</DCArtboard>
      </DCSection>

      <DCSection id="dice" title="Girar dado online" subtitle="3 organizações: D6 clássico, multi-dado RPG e bench com histórico">
        <DCArtboard id="dice-1" label="V1 · D6 clássico com cubo 3D"            width={W} height={H}>{wrap(DiceV1)}</DCArtboard>
        <DCArtboard id="dice-2" label="V2 · Multi-dado RPG com modificador"     width={W} height={H}>{wrap(DiceV2)}</DCArtboard>
        <DCArtboard id="dice-3" label="V3 · Bench com lançadores e histórico"   width={W} height={H}>{wrap(DiceV3)}</DCArtboard>
      </DCSection>

      <DCSection id="toolbars" title="Toolbars" subtitle="6 padrões de organização para toolbars de ferramentas">
        <DCArtboard id="tb-9"  label="V9 · Abas com indicador inferior"        width={W} height={360}>{wrap(TbV9)}</DCArtboard>
        <DCArtboard id="tb-10" label="V10 · Breadcrumb + chips de filtro"       width={W} height={360}>{wrap(TbV10)}</DCArtboard>
        <DCArtboard id="tb-11" label="V11 · Vidro fosco (backdrop-filter)"      width={W} height={360}>{wrap(TbV11)}</DCArtboard>
        <DCArtboard id="tb-12" label="V12 · Stepper de etapas com progress"     width={W} height={360}>{wrap(TbV12)}</DCArtboard>
        <DCArtboard id="tb-13" label="V13 · Barra de comando estilo Raycast"    width={W} height={360}>{wrap(TbV13)}</DCArtboard>
        <DCArtboard id="tb-14" label="V14 · Barra de status inferior"           width={W} height={360}>{wrap(TbV14)}</DCArtboard>
      </DCSection>
    </DesignCanvas>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
