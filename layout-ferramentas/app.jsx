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
    </DesignCanvas>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
