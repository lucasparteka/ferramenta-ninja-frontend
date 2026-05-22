/* eslint-disable */
// 4 variations of a barcode generator. Light theme, Inter.
// Renders realistic SVG patterns for EAN-13, Code128, QR, Code39, ITF, PDF417, Data Matrix, UPC-A.

// Deterministic pseudo-random bar widths from a seed string
function seedBars(seed, count, min = 1, max = 4) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  const out = [];
  for (let i = 0; i < count; i++) {
    h = (h * 1664525 + 1013904223) >>> 0;
    out.push(min + (h % (max - min + 1)));
  }
  return out;
}

// 1D barcode SVG renderer (EAN-13, Code128, Code39, ITF, UPC-A)
function Bars1D({ value, height = 80, scale = 1.6, quiet = true, format = 'ean13', color = '#0f0f12' }) {
  const counts = { ean13: 60, code128: 70, code39: 48, itf: 40, upca: 56 };
  const widths = seedBars(value + format, counts[format] || 60, 1, format === 'code39' ? 3 : 4);
  let x = quiet ? 12 : 0;
  const bars = [];
  let on = true;
  // Guard pattern start
  if (format === 'ean13' || format === 'upca') {
    bars.push({ x, w: 1.2 }); x += 1.2 * scale * 1.2; bars.push({ x, w: 0 }); x += scale * 1.2;
    bars.push({ x, w: 1.2 }); x += 1.2 * scale * 1.2;
  }
  widths.forEach(w => {
    if (on) bars.push({ x, w: w * scale });
    x += w * scale;
    on = !on;
  });
  // Guard pattern end
  if (format === 'ean13' || format === 'upca') {
    x += scale * 1.2;
    bars.push({ x, w: 1.2 }); x += 1.2 * scale * 1.2; bars.push({ x, w: 0 }); x += scale * 1.2;
    bars.push({ x, w: 1.2 }); x += 1.2 * scale * 1.2;
  }
  const totalW = x + (quiet ? 12 : 0);
  return (
    <svg viewBox={`0 0 ${totalW} ${height + 18}`} width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
      {bars.filter(b => b.w > 0).map((b, i) => (
        <rect key={i} x={b.x} y={0} width={b.w} height={height} fill={color}/>
      ))}
      <text x={totalW / 2} y={height + 14} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={color} letterSpacing="2">{value}</text>
    </svg>
  );
}

// QR code (stylized but recognizable)
function BarsQR({ value, size = 140, color = '#0f0f12' }) {
  const N = 25;
  const cell = size / N;
  let h = 0;
  for (let i = 0; i < value.length; i++) h = (h * 31 + value.charCodeAt(i)) >>> 0;
  const grid = Array.from({ length: N }, () => Array(N).fill(0));
  // Finder patterns (3 corners)
  const finder = (r, c) => {
    for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) {
      const on = i === 0 || i === 6 || j === 0 || j === 6 || (i >= 2 && i <= 4 && j >= 2 && j <= 4);
      grid[r + i][c + j] = on ? 1 : -1;
    }
  };
  finder(0, 0); finder(0, N - 7); finder(N - 7, 0);
  // Alignment pattern
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) {
    const on = i === 0 || i === 4 || j === 0 || j === 4 || (i === 2 && j === 2);
    grid[N - 9 + i][N - 9 + j] = on ? 1 : -1;
  }
  // Timing
  for (let i = 8; i < N - 8; i++) { grid[6][i] = i % 2 === 0 ? 1 : -1; grid[i][6] = i % 2 === 0 ? 1 : -1; }
  // Data
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    if (grid[i][j] !== 0) continue;
    h = (h * 1664525 + 1013904223) >>> 0;
    grid[i][j] = (h % 100) < 48 ? 1 : -1;
  }
  return (
    <svg viewBox={`0 0 ${size} ${size}`} width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
      {grid.flatMap((row, i) => row.map((v, j) => v === 1 ? (
        <rect key={`${i}-${j}`} x={j * cell} y={i * cell} width={cell + 0.5} height={cell + 0.5} fill={color}/>
      ) : null))}
    </svg>
  );
}

// Data Matrix (stylized 14x14)
function BarsDM({ value, size = 110, color = '#0f0f12' }) {
  const N = 14;
  const cell = size / N;
  let h = 0;
  for (let i = 0; i < value.length; i++) h = (h * 31 + value.charCodeAt(i)) >>> 0;
  const cells = [];
  // Left + bottom solid borders
  for (let i = 0; i < N; i++) { cells.push([N - 1, i]); cells.push([i, 0]); }
  // Top + right dashed borders
  for (let i = 0; i < N; i += 2) { cells.push([0, i]); cells.push([i, N - 1]); }
  // Data
  for (let i = 1; i < N - 1; i++) for (let j = 1; j < N - 1; j++) {
    h = (h * 1664525 + 1013904223) >>> 0;
    if ((h % 100) < 50) cells.push([i, j]);
  }
  return (
    <svg viewBox={`0 0 ${size} ${size}`} width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
      {cells.map(([r, c], i) => (
        <rect key={i} x={c * cell} y={r * cell} width={cell + 0.4} height={cell + 0.4} fill={color}/>
      ))}
    </svg>
  );
}

// PDF417 (stacked rectangle)
function BarsPDF417({ value, height = 60, color = '#0f0f12' }) {
  const rows = 5;
  const cols = 90;
  const rowH = height / rows;
  const colW = 2.2;
  const widths = seedBars(value + 'pdf417', rows * cols, 1, 1);
  return (
    <svg viewBox={`0 0 ${cols * colW + 24} ${height}`} width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
      {Array.from({ length: rows }).map((_, r) => (
        widths.slice(r * cols, (r + 1) * cols).map((w, c) => {
          const seedVal = (widths[r * cols + c] + c + r) % 3;
          return seedVal !== 2 ? (
            <rect key={`${r}-${c}`} x={12 + c * colW} y={r * rowH} width={colW * (seedVal === 0 ? 1.6 : 1)} height={rowH - 0.5} fill={color}/>
          ) : null;
        })
      ))}
    </svg>
  );
}

function BarcodeRender({ format, value, color = '#0f0f12' }) {
  if (format === 'qr') return <BarsQR value={value} color={color}/>;
  if (format === 'datamatrix') return <BarsDM value={value} color={color}/>;
  if (format === 'pdf417') return <BarsPDF417 value={value} color={color}/>;
  return <Bars1D value={value} format={format} color={color}/>;
}

const FORMATS = [
  { id: 'ean13',     label: 'EAN-13',      group: '1D',   sample: '7891234567895', desc: 'Varejo internacional' },
  { id: 'upca',      label: 'UPC-A',       group: '1D',   sample: '012345678905',  desc: 'Varejo EUA' },
  { id: 'code128',   label: 'Code 128',    group: '1D',   sample: 'INV-2025-0042', desc: 'Alfanumérico denso' },
  { id: 'code39',    label: 'Code 39',     group: '1D',   sample: 'ASSET-7842',    desc: 'Industrial / etiquetas' },
  { id: 'itf',       label: 'ITF',         group: '1D',   sample: '14012345678907', desc: 'Caixas e paletes' },
  { id: 'qr',        label: 'QR Code',     group: '2D',   sample: 'https://exemplo.com/p/27a91', desc: 'URLs, vCards, Pix' },
  { id: 'datamatrix',label: 'Data Matrix', group: '2D',   sample: 'SN-77F2A8',     desc: 'Peças, farmácia, micro' },
  { id: 'pdf417',    label: 'PDF417',      group: '2D',   sample: 'CNH-12345678901', desc: 'Documentos, embarques' },
];

function BcStyles() {
  return (
    <style>{`
      .bc { font-family: var(--font); color: var(--text); background: var(--bg); }
      .bc .pane { background:#fff; border:1px solid var(--border); border-radius:var(--radius); }
      .bc .fchip {
        display:inline-flex; align-items:center; gap:6px;
        padding:4px 9px; border-radius:6px;
        background:var(--surface-2); color:var(--text-2);
        font-size:11px; font-weight:600; letter-spacing:0.03em;
      }
      .bc .fchip.on { background:var(--accent-soft); color:var(--accent); }
      .bc .bgrid { background-image: linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px); background-size: 20px 20px; background-position:-1px -1px; }
      .bc .fcard {
        display:flex; flex-direction:column; gap:8px;
        padding:10px; border-radius:8px;
        border:1px solid var(--border);
        background:#fff;
        cursor:pointer; text-align:left;
      }
      .bc .fcard.on { border-color:var(--accent); background:var(--accent-soft); }
      .bc .fcard .ftag { font-size:9.5px; font-weight:700; letter-spacing:0.06em; color:var(--text-3); }
      .bc .fcard.on .ftag { color:var(--accent); }
      .bc .fname { font-size:13px; font-weight:600; }
      .bc .fmini { width:100%; height:34px; display:flex; align-items:center; justify-content:center; color:var(--text-2); }
      .bc .fcard.on .fmini { color:var(--accent); }
    `}</style>
  );
}

// ============================================================
// V1 — Hero preview + format grid below
// ============================================================
function BcV1() {
  const active = 'ean13';
  const value = '7891234567895';
  return (
    <div className="bc" style={{ padding:24, height:'100%', display:'flex', flexDirection:'column', gap:14 }}>
      <BcStyles />
      <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between' }}>
        <div>
          <div style={{ fontSize:18, fontWeight:600, letterSpacing:'-0.01em' }}>Gerador de código de barras</div>
          <div style={{ fontSize:12.5, color:'var(--text-3)', marginTop:2 }}>8 formatos suportados. Saída em SVG ou PNG, gerada localmente.</div>
        </div>
        <div style={{ display:'flex', gap:8 }}>
          <button className="btn"><Icons.Download size={13}/> SVG</button>
          <button className="btn"><Icons.Download size={13}/> PNG</button>
          <button className="btn btn-primary"><Icons.Copy size={13}/> Copiar</button>
        </div>
      </div>

      {/* Hero preview + input */}
      <div style={{ display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:14, minHeight:0 }}>
        <div className="pane bgrid" style={{ padding:'28px 32px', display:'flex', alignItems:'center', justifyContent:'center', minHeight:230 }}>
          <div style={{ width:'88%', height:170 }}>
            <Bars1D value={value} format="ean13"/>
          </div>
        </div>
        <div className="pane" style={{ padding:'18px 20px', display:'flex', flexDirection:'column', gap:14 }}>
          <div>
            <div className="label" style={{ marginBottom:6 }}>Conteúdo</div>
            <div style={{ padding:'10px 12px', border:'1px solid var(--border-strong)', borderRadius:8, background:'var(--surface)', display:'flex', alignItems:'center', gap:8 }}>
              <Icons.Hash size={14}/>
              <span className="mono" style={{ fontSize:14, fontWeight:600 }}>{value}</span>
              <div style={{ flex:1 }}/>
              <span className="chip"><Icons.Check size={10}/> 13 dígitos · válido</span>
            </div>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
            <div>
              <div className="label" style={{ marginBottom:6 }}>Formato</div>
              <div style={{ padding:'8px 12px', border:'1px solid var(--border-strong)', borderRadius:8, background:'#fff', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                <span style={{ fontSize:13, fontWeight:600 }}>EAN-13</span>
                <Icons.Chevron size={12}/>
              </div>
            </div>
            <div>
              <div className="label" style={{ marginBottom:6 }}>Altura</div>
              <div style={{ padding:'8px 12px', border:'1px solid var(--border-strong)', borderRadius:8, background:'#fff', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                <span className="mono" style={{ fontSize:13, fontWeight:600 }}>100px</span>
                <div style={{ display:'flex', gap:2 }}>
                  <Icons.Minus size={10}/><Icons.Plus size={10}/>
                </div>
              </div>
            </div>
          </div>
          <div>
            <div className="label" style={{ marginBottom:6 }}>Opções</div>
            <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
              <button className="toggle on"><span className="dot"/>Mostrar texto</button>
              <button className="toggle on"><span className="dot"/>Quiet zone</button>
              <button className="toggle"><span className="dot"/>Fundo transparente</button>
              <button className="toggle"><span className="dot"/>Alta resolução</button>
            </div>
          </div>
          <div className="divider divider-h"/>
          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
            <span className="label">Cor das barras</span>
            <div style={{ display:'flex', gap:4 }}>
              {['#0f0f12', '#1d4ed8', '#dc2626', '#059669', '#7c3aed'].map((c, i) => (
                <span key={c} style={{ width:18, height:18, borderRadius:4, background:c, border: i === 0 ? '2px solid var(--accent)' : '1px solid var(--border)', boxSizing:'border-box' }}/>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Format grid */}
      <div style={{ display:'flex', flexDirection:'column', gap:10, flex:1, minHeight:0 }}>
        <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between' }}>
          <div className="label">Outros formatos</div>
          <div style={{ display:'flex', gap:6 }}>
            <span className="fchip on">Todos</span>
            <span className="fchip">1D linear</span>
            <span className="fchip">2D matricial</span>
          </div>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(8, 1fr)', gap:8 }}>
          {FORMATS.map(f => (
            <div key={f.id} className={`fcard ${f.id === active ? 'on' : ''}`}>
              <div className="ftag">{f.group}</div>
              <div className="fmini">
                <BarcodeRender format={f.id} value={f.sample}/>
              </div>
              <div className="fname">{f.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// V2 — Format list on the left, preview + input on the right
// ============================================================
function BcV2() {
  const active = 'qr';
  const value = 'https://exemplo.com/p/27a91';
  return (
    <div className="bc" style={{ height:'100%', display:'grid', gridTemplateColumns:'260px 1fr' }}>
      <BcStyles />
      <aside style={{ background:'#fff', borderRight:'1px solid var(--border)', padding:'18px 14px', display:'flex', flexDirection:'column', gap:10, overflow:'hidden' }}>
        <div style={{ padding:'0 6px 6px', display:'flex', alignItems:'center', gap:8 }}>
          <Icons.Hash size={15}/>
          <div style={{ fontWeight:600 }}>Formatos</div>
          <span className="chip" style={{ marginLeft:'auto' }}>8</span>
        </div>
        <div style={{ padding:'8px 10px', border:'1px solid var(--border)', borderRadius:8, background:'var(--surface)', display:'flex', alignItems:'center', gap:6, color:'var(--text-3)' }}>
          <Icons.Search size={13}/>
          <span style={{ fontSize:12.5 }}>Buscar formato…</span>
        </div>
        <div className="label" style={{ marginTop:4, padding:'0 6px' }}>1D · Linear</div>
        {FORMATS.filter(f => f.group === '1D').map(f => (
          <button key={f.id} style={{
            display:'flex', alignItems:'center', gap:10, padding:'10px 10px', borderRadius:8,
            background: f.id === active ? 'var(--accent-soft)' : 'transparent',
            border:'1px solid', borderColor: f.id === active ? 'var(--accent-border)' : 'transparent',
            textAlign:'left',
          }}>
            <div style={{ width:28, height:24, color: f.id === active ? 'var(--accent)' : 'var(--text-2)' }}>
              <BarcodeRender format={f.id} value={f.sample}/>
            </div>
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ fontSize:13, fontWeight:600, color: f.id === active ? 'var(--accent)' : 'var(--text)' }}>{f.label}</div>
              <div style={{ fontSize:11, color:'var(--text-3)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{f.desc}</div>
            </div>
          </button>
        ))}
        <div className="label" style={{ marginTop:4, padding:'0 6px' }}>2D · Matricial</div>
        {FORMATS.filter(f => f.group === '2D').map(f => (
          <button key={f.id} style={{
            display:'flex', alignItems:'center', gap:10, padding:'10px 10px', borderRadius:8,
            background: f.id === active ? 'var(--accent-soft)' : 'transparent',
            border:'1px solid', borderColor: f.id === active ? 'var(--accent-border)' : 'transparent',
            textAlign:'left',
          }}>
            <div style={{ width:26, height:26, color: f.id === active ? 'var(--accent)' : 'var(--text-2)' }}>
              <BarcodeRender format={f.id} value={f.sample}/>
            </div>
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ fontSize:13, fontWeight:600, color: f.id === active ? 'var(--accent)' : 'var(--text)' }}>{f.label}</div>
              <div style={{ fontSize:11, color:'var(--text-3)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{f.desc}</div>
            </div>
          </button>
        ))}
      </aside>

      <main style={{ padding:24, display:'flex', flexDirection:'column', gap:14, background:'var(--surface)', overflow:'hidden' }}>
        <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between' }}>
          <div>
            <div style={{ fontSize:18, fontWeight:600, letterSpacing:'-0.01em' }}>QR Code</div>
            <div style={{ fontSize:12.5, color:'var(--text-3)', marginTop:2 }}>Matricial 2D · até 4.296 caracteres · correção de erros até 30%</div>
          </div>
          <div style={{ display:'flex', gap:8 }}>
            <button className="btn"><Icons.Refresh size={13}/></button>
            <button className="btn"><Icons.Download size={13}/> Exportar</button>
            <button className="btn btn-primary"><Icons.Copy size={13}/> Copiar</button>
          </div>
        </div>

        {/* Input */}
        <div className="pane" style={{ padding:'14px 16px', display:'flex', flexDirection:'column', gap:8 }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
            <div className="label">Conteúdo</div>
            <div style={{ display:'flex', gap:6 }}>
              <span className="chip">URL</span>
              <span className="chip">Texto</span>
              <span className="chip">vCard</span>
              <span className="chip">Pix</span>
              <span className="chip">Wi-Fi</span>
            </div>
          </div>
          <div style={{ padding:'10px 12px', border:'1px solid var(--border-strong)', borderRadius:8, background:'#fff', fontFamily:'var(--mono)', fontSize:13, color:'var(--text)' }}>
            {value}<span style={{ background:'var(--accent)', width:1.5, height:14, display:'inline-block', verticalAlign:'middle', marginLeft:1, animation:'blink 1s steps(1) infinite' }}/>
          </div>
        </div>

        {/* Preview + side */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 280px', gap:14, flex:1, minHeight:0 }}>
          <div className="pane bgrid" style={{ display:'flex', alignItems:'center', justifyContent:'center', padding:24 }}>
            <div style={{ width:240, height:240 }}>
              <BarsQR value={value}/>
            </div>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            <div className="pane" style={{ padding:'14px 16px' }}>
              <div className="label" style={{ marginBottom:8 }}>Nível de correção</div>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:4 }}>
                {[['L', '7%'], ['M', '15%'], ['Q', '25%'], ['H', '30%']].map(([k, v], i) => (
                  <button key={k} style={{
                    padding:'8px 0', borderRadius:6, fontSize:12, fontWeight:600,
                    background: i === 2 ? 'var(--accent)' : 'var(--surface)',
                    color: i === 2 ? '#fff' : 'var(--text-2)',
                    border:'1px solid', borderColor: i === 2 ? 'var(--accent)' : 'var(--border)',
                  }}>
                    <div>{k}</div>
                    <div style={{ fontSize:10, opacity:0.8, fontWeight:500 }}>{v}</div>
                  </button>
                ))}
              </div>
            </div>
            <div className="pane" style={{ padding:'14px 16px' }}>
              <div className="label" style={{ marginBottom:8 }}>Estilo</div>
              <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
                {['Quadrado', 'Pontos', 'Suave'].map((s, i) => (
                  <button key={s} className={`fchip ${i === 0 ? 'on' : ''}`}>{s}</button>
                ))}
              </div>
            </div>
            <div className="pane" style={{ padding:'14px 16px' }}>
              <div className="label" style={{ marginBottom:8 }}>Logo central</div>
              <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                <div style={{ width:36, height:36, borderRadius:6, border:'1.5px dashed var(--border-strong)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--text-3)' }}>
                  <Icons.Plus size={14}/>
                </div>
                <span style={{ fontSize:12, color:'var(--text-3)' }}>Arraste um SVG/PNG</span>
              </div>
            </div>
            <div className="pane" style={{ padding:'14px 16px', flex:1 }}>
              <div className="label" style={{ marginBottom:8 }}>Capacidade</div>
              <div style={{ display:'flex', alignItems:'baseline', gap:4 }}>
                <div className="mono" style={{ fontSize:22, fontWeight:700 }}>26</div>
                <div style={{ fontSize:12, color:'var(--text-3)' }}>/ 4 296 caracteres</div>
              </div>
              <div className="strength" style={{ marginTop:8, height:5 }}>
                <div style={{ width:'1%', height:'100%', background:'var(--add)', borderRadius:999 }}/>
              </div>
              <div style={{ fontSize:11, color:'var(--text-3)', marginTop:6 }}>Versão 2 · 25×25 módulos</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// ============================================================
// V3 — Gallery: same data, all formats rendered side-by-side
// ============================================================
function BcV3() {
  const sharedValue = '7891234567895';
  const longValue = 'INV-2025-0042';
  const urlValue = 'https://exemplo.com/p/27a91';
  return (
    <div className="bc" style={{ padding:24, height:'100%', display:'flex', flexDirection:'column', gap:14 }}>
      <BcStyles />
      <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between' }}>
        <div>
          <div style={{ fontSize:18, fontWeight:600, letterSpacing:'-0.01em' }}>Galeria de formatos</div>
          <div style={{ fontSize:12.5, color:'var(--text-3)', marginTop:2 }}>Mesmo conteúdo renderizado em todos os formatos disponíveis para comparar densidade e legibilidade.</div>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <span className="chip" style={{ background:'var(--accent-soft)', color:'var(--accent)' }}>
            <Icons.Hash size={10}/> Conteúdo único
          </span>
          <button className="btn"><Icons.Download size={13}/> Exportar tudo (.zip)</button>
        </div>
      </div>

      {/* Shared input bar */}
      <div className="pane" style={{ padding:'14px 18px', display:'grid', gridTemplateColumns:'auto 1fr auto auto', gap:14, alignItems:'center' }}>
        <div className="label">Numérico</div>
        <div style={{ padding:'8px 12px', border:'1px solid var(--border)', borderRadius:8, background:'var(--surface)', fontFamily:'var(--mono)', fontSize:14, fontWeight:600 }}>{sharedValue}</div>
        <div className="divider divider-v" style={{ height:22 }}/>
        <div style={{ display:'flex', gap:10, alignItems:'center' }}>
          <div className="label">Alfanumérico</div>
          <div style={{ padding:'8px 12px', border:'1px solid var(--border)', borderRadius:8, background:'var(--surface)', fontFamily:'var(--mono)', fontSize:14, fontWeight:600 }}>{longValue}</div>
        </div>
      </div>

      {/* 4 columns x 2 rows */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gridTemplateRows:'1fr 1fr', gap:12, flex:1, minHeight:0 }}>
        {FORMATS.map(f => {
          const v = f.group === '2D' && f.id === 'qr' ? urlValue : (f.id === 'code128' || f.id === 'code39' ? longValue : sharedValue);
          return (
            <div key={f.id} className="pane" style={{ padding:'14px 16px', display:'flex', flexDirection:'column', gap:8, minHeight:0 }}>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                  <span style={{ fontSize:9.5, fontWeight:700, color:'var(--text-3)', letterSpacing:'0.06em' }}>{f.group}</span>
                  <div style={{ fontSize:13.5, fontWeight:600 }}>{f.label}</div>
                </div>
                <div style={{ display:'flex', gap:4 }}>
                  <Icons.Copy size={11}/>
                  <Icons.Download size={11}/>
                </div>
              </div>
              <div className="bgrid" style={{ flex:1, minHeight:0, display:'flex', alignItems:'center', justifyContent:'center', padding:10, border:'1px solid var(--border)', borderRadius:6 }}>
                <div style={{ width: f.group === '2D' ? '60%' : '90%', height: f.group === '2D' ? '90%' : '70%' }}>
                  <BarcodeRender format={f.id} value={v}/>
                </div>
              </div>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                <div style={{ fontSize:11, color:'var(--text-3)' }}>{f.desc}</div>
                <div className="mono" style={{ fontSize:10.5, color:'var(--text-3)' }}>{v.length} ch</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================
// V4 — Batch: list of items, each with its own barcode + format
// ============================================================
function BcV4() {
  const items = [
    { code: '7891234567895', fmt: 'ean13',     name: 'Café torrado 250g',       sku: 'CAF-250',  qty: 24 },
    { code: '7894561230018', fmt: 'ean13',     name: 'Chá verde sachê',         sku: 'CHA-V12',  qty: 12 },
    { code: 'INV-2025-0042', fmt: 'code128',   name: 'Pedido de entrega',       sku: 'PED-0042', qty: 1  },
    { code: 'ASSET-7842',    fmt: 'code39',    name: 'Patrimônio · monitor 27"',sku: 'AST-7842', qty: 1  },
    { code: '14012345678907',fmt: 'itf',       name: 'Caixa master · 24un',     sku: 'BOX-7891', qty: 6  },
    { code: 'https://exemplo.com/p/27a91', fmt: 'qr', name: 'Página do produto',sku: 'URL-27A91',qty: 1 },
  ];
  return (
    <div className="bc" style={{ padding:24, height:'100%', display:'flex', flexDirection:'column', gap:14 }}>
      <BcStyles />
      <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between' }}>
        <div>
          <div style={{ fontSize:18, fontWeight:600, letterSpacing:'-0.01em' }}>Geração em lote</div>
          <div style={{ fontSize:12.5, color:'var(--text-3)', marginTop:2 }}>Cole uma lista CSV ou colunas conteúdo · formato · rótulo. Imprime folhas de etiquetas A4.</div>
        </div>
        <div style={{ display:'flex', gap:8 }}>
          <button className="btn"><Icons.Upload size={13}/> Importar CSV</button>
          <button className="btn"><Icons.Plus size={13}/> Adicionar</button>
          <button className="btn btn-primary"><Icons.Download size={13}/> Exportar PDF (6 etiquetas)</button>
        </div>
      </div>

      {/* Stats strip */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4, 1fr) auto', gap:1, background:'var(--border)', border:'1px solid var(--border)', borderRadius:'var(--radius)', overflow:'hidden' }}>
        {[
          ['Itens', '6'],
          ['Formatos', '4 distintos'],
          ['Layout', 'A4 · 3×6 etiquetas'],
          ['Validação', '6 / 6 OK'],
        ].map(([l, v], i) => (
          <div key={l} style={{ padding:'10px 14px', background:'#fff' }}>
            <div className="label" style={{ fontSize:10 }}>{l}</div>
            <div style={{ fontSize:14, fontWeight:700, marginTop:2 }}>{v}</div>
          </div>
        ))}
        <div style={{ padding:'10px 14px', background:'#fff', display:'flex', alignItems:'center', gap:8 }}>
          <span className="chip" style={{ background:'var(--add-soft)', color:'var(--add)' }}>
            <Icons.Check size={10}/> Pronto
          </span>
        </div>
      </div>

      {/* Table */}
      <div className="pane" style={{ flex:1, minHeight:0, display:'flex', flexDirection:'column', overflow:'hidden' }}>
        <div style={{ display:'grid', gridTemplateColumns:'40px 1.4fr 110px 1.4fr 80px 60px', padding:'10px 16px', background:'var(--surface)', borderBottom:'1px solid var(--border)' }}>
          {['', 'Conteúdo', 'Formato', 'Pré-visualização', 'Qtd', ''].map((h, i) => (
            <div key={i} className="label" style={{ fontSize:10.5, textAlign: i === 4 ? 'right' : 'left' }}>{h}</div>
          ))}
        </div>
        <div style={{ flex:1, overflow:'auto' }}>
          {items.map((it, i) => (
            <div key={i} style={{
              display:'grid',
              gridTemplateColumns:'40px 1.4fr 110px 1.4fr 80px 60px',
              padding:'10px 16px', borderBottom:'1px solid var(--border)',
              alignItems:'center',
              background: i === 1 ? 'var(--accent-soft)' : '#fff',
            }}>
              <div className="mono" style={{ fontSize:11.5, color:'var(--text-3)' }}>{String(i + 1).padStart(2, '0')}</div>
              <div>
                <div style={{ fontSize:13, fontWeight:600 }}>{it.name}</div>
                <div className="mono" style={{ fontSize:11, color:'var(--text-3)' }}>{it.code} · SKU {it.sku}</div>
              </div>
              <div>
                <span className="fchip" style={{ textTransform:'uppercase' }}>{FORMATS.find(f => f.id === it.fmt).label}</span>
              </div>
              <div style={{ height:42, display:'flex', alignItems:'center' }}>
                <div style={{ width: it.fmt === 'qr' ? 42 : 180, height: 38 }}>
                  <BarcodeRender format={it.fmt} value={it.code}/>
                </div>
              </div>
              <div className="mono" style={{ fontSize:13, textAlign:'right', fontWeight:600 }}>{it.qty}</div>
              <div style={{ display:'flex', justifyContent:'flex-end', gap:6, color:'var(--text-3)' }}>
                <Icons.Copy size={13}/><Icons.Trash size={13}/>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { BcV1, BcV2, BcV3, BcV4 });
