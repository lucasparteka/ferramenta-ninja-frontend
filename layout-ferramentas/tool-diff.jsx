/* eslint-disable */
// 4 variations of a text-diff tool. Light theme, Inter, desktop ~1280px wide.

const SAMPLE_A = `function greet(user) {
  const name = user.name;
  console.log("Hello " + name);
  return true;
}`;
const SAMPLE_B = `function greet(user, locale = "pt-BR") {
  const name = user?.fullName;
  console.log(\`Olá \${name}\`);
  return { ok: true };
}`;

// Pre-computed unified diff lines for visual fidelity
const DIFF_LINES = [
  { t: 'ctx', n1: 1, n2: 1, s: 'function greet(user) {', mark: 'd', s2: 'function greet(user, locale = "pt-BR") {' },
  { t: 'ctx', n1: 2, n2: 2, s: '  const name = user.name;', mark: 'd', s2: '  const name = user?.fullName;' },
  { t: 'ctx', n1: 3, n2: 3, s: '  console.log("Hello " + name);', mark: 'd', s2: '  console.log(`Olá ${name}`);' },
  { t: 'ctx', n1: 4, n2: 4, s: '  return true;', mark: 'd', s2: '  return { ok: true };' },
  { t: 'eq',  n1: 5, n2: 5, s: '}' },
];

// Inline char-level highlight builder for the side-by-side view
function HiLine({ chunks }) {
  return (
    <>{chunks.map((c, i) => (
      <span key={i} className={c.k === 'a' ? 'tdh-add' : c.k === 'r' ? 'tdh-del' : ''}>{c.t}</span>
    ))}</>
  );
}

const HI_A = [
  [{ k:'eq', t:'function greet(user'}, {k:'r', t:''}, {k:'eq', t:') {'}],
  [{ k:'eq', t:'  const name = user'}, {k:'r', t:'.name'}, {k:'eq', t:';'}],
  [{ k:'eq', t:'  console.log('}, {k:'r', t:'"Hello " + name'}, {k:'eq', t:');'}],
  [{ k:'eq', t:'  return '}, {k:'r', t:'true'}, {k:'eq', t:';'}],
  [{ k:'eq', t:'}' }],
];
const HI_B = [
  [{ k:'eq', t:'function greet(user'}, {k:'a', t:', locale = "pt-BR"'}, {k:'eq', t:') {'}],
  [{ k:'eq', t:'  const name = user'}, {k:'a', t:'?.fullName'}, {k:'eq', t:';'}],
  [{ k:'eq', t:'  console.log('}, {k:'a', t:'`Olá ${name}`'}, {k:'eq', t:');'}],
  [{ k:'eq', t:'  return '}, {k:'a', t:'{ ok: true }'}, {k:'eq', t:';'}],
  [{ k:'eq', t:'}' }],
];

const DiffStyles = () => (
  <style>{`
    .td { font-family: var(--font); color: var(--text); background: var(--bg); }
    .td .pane { background:#fff; border:1px solid var(--border); border-radius:var(--radius); overflow:hidden; }
    .td .pane-h { display:flex; align-items:center; gap:10px; padding:10px 14px; border-bottom:1px solid var(--border); background: var(--surface); font-size:12px; font-weight:500; color: var(--text-2);}
    .td .pane-h .name { color: var(--text); font-weight:600; }
    .td .code { font-family: var(--mono); font-size:12.5px; line-height:1.7; color: var(--text); }
    .td .code .ln { display:grid; grid-template-columns: 38px 14px 1fr; }
    .td .code .ln .num { color: var(--text-4); text-align:right; padding-right:10px; user-select:none; }
    .td .code .ln .mk { color: var(--text-4); text-align:center; }
    .td .code .ln.add { background: var(--add-soft); }
    .td .code .ln.del { background: var(--del-soft); }
    .td .code .ln.add .mk { color: var(--add); }
    .td .code .ln.del .mk { color: var(--del); }
    .td .tdh-add { background: color-mix(in oklab, var(--add) 18%, transparent); border-radius:3px; }
    .td .tdh-del { background: color-mix(in oklab, var(--del) 18%, transparent); border-radius:3px; text-decoration: line-through; text-decoration-color: color-mix(in oklab, var(--del) 50%, transparent); }
    .td .gutter { background:#fff; }
    .td .ws { color: var(--text-4); }
  `}</style>
);

// ============================================================
// V1 — Classic split, toolbar above with option toggles
// ============================================================
function DiffV1() {
  return (
    <div className="td" style={{ padding: 24, height: '100%', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <DiffStyles />
      {/* Title row */}
      <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between' }}>
        <div>
          <div style={{ fontSize:18, fontWeight:600, letterSpacing:'-0.01em' }}>Comparar textos</div>
          <div style={{ fontSize:12.5, color:'var(--text-3)', marginTop:2 }}>Identifica diferenças linha a linha e caractere a caractere.</div>
        </div>
        <div style={{ display:'flex', gap:8 }}>
          <button className="btn"><Icons.Upload size={13}/> Importar</button>
          <button className="btn"><Icons.Copy size={13}/> Compartilhar</button>
          <button className="btn btn-primary"><Icons.Diff size={13}/> Comparar</button>
        </div>
      </div>

      {/* Options bar */}
      <div style={{ display:'flex', alignItems:'center', gap:8, padding:'10px 12px', background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--radius)' }}>
        <span className="label" style={{ marginRight:4 }}>Opções</span>
        <button className="toggle on"><span className="dot"/>Ignorar espaços</button>
        <button className="toggle on"><span className="dot"/>Ignorar quebras</button>
        <button className="toggle"><span className="dot"/>Ignorar case</button>
        <button className="toggle"><span className="dot"/>Ignorar pontuação</button>
        <div className="divider divider-v" style={{ height:18, margin:'0 6px' }}/>
        <span className="label" style={{ marginRight:4 }}>Granularidade</span>
        <div style={{ display:'flex', border:'1px solid var(--border-strong)', borderRadius:6, overflow:'hidden', background:'#fff' }}>
          <button className="btn-sm" style={{ background:'var(--accent-soft)', color:'var(--accent)', fontWeight:600, padding:'5px 10px' }}>Char</button>
          <button className="btn-sm" style={{ padding:'5px 10px', borderLeft:'1px solid var(--border)' }}>Palavra</button>
          <button className="btn-sm" style={{ padding:'5px 10px', borderLeft:'1px solid var(--border)' }}>Linha</button>
        </div>
        <div style={{ flex:1 }}/>
        <span className="chip"><span style={{ width:6, height:6, borderRadius:'50%', background:'var(--add)' }}/>+12 adições</span>
        <span className="chip"><span style={{ width:6, height:6, borderRadius:'50%', background:'var(--del)' }}/>−8 remoções</span>
      </div>

      {/* Split panes */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14, flex:1, minHeight:0 }}>
        <div className="pane" style={{ display:'flex', flexDirection:'column' }}>
          <div className="pane-h">
            <span className="name">Original</span>
            <span className="chip">v1 — main.js</span>
            <div style={{ flex:1 }}/>
            <span style={{ color:'var(--text-3)' }}>5 linhas · 142 chars</span>
          </div>
          <div className="code" style={{ padding:'10px 0', flex:1 }}>
            {HI_A.map((chunks, i) => (
              <div key={i} className={`ln ${chunks.some(c=>c.k==='r') ? 'del' : ''}`}>
                <div className="num">{i+1}</div>
                <div className="mk">{chunks.some(c=>c.k==='r') ? '−' : ' '}</div>
                <div><HiLine chunks={chunks}/></div>
              </div>
            ))}
          </div>
        </div>
        <div className="pane" style={{ display:'flex', flexDirection:'column' }}>
          <div className="pane-h">
            <span className="name">Modificado</span>
            <span className="chip">v2 — main.js</span>
            <div style={{ flex:1 }}/>
            <span style={{ color:'var(--text-3)' }}>5 linhas · 168 chars</span>
          </div>
          <div className="code" style={{ padding:'10px 0', flex:1 }}>
            {HI_B.map((chunks, i) => (
              <div key={i} className={`ln ${chunks.some(c=>c.k==='a') ? 'add' : ''}`}>
                <div className="num">{i+1}</div>
                <div className="mk">{chunks.some(c=>c.k==='a') ? '+' : ' '}</div>
                <div><HiLine chunks={chunks}/></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// V2 — Left rail of options, unified diff in main area
// ============================================================
function DiffV2() {
  const Group = ({ title, children }) => (
    <div>
      <div className="label" style={{ marginBottom:8 }}>{title}</div>
      <div style={{ display:'flex', flexDirection:'column', gap:6 }}>{children}</div>
    </div>
  );
  const Check = ({ on, children }) => (
    <label style={{ display:'flex', alignItems:'center', gap:8, fontSize:12.5, color:'var(--text-2)', cursor:'pointer' }}>
      <span style={{ width:14, height:14, borderRadius:4, border:'1px solid var(--border-strong)', background: on ? 'var(--accent)' : '#fff', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff' }}>
        {on && <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l4 4 10-10"/></svg>}
      </span>
      {children}
    </label>
  );
  return (
    <div className="td" style={{ height:'100%', display:'grid', gridTemplateColumns:'240px 1fr', background:'var(--surface)' }}>
      <DiffStyles />
      {/* Left rail */}
      <aside style={{ background:'#fff', borderRight:'1px solid var(--border)', padding:'20px 18px', display:'flex', flexDirection:'column', gap:22 }}>
        <div>
          <div style={{ display:'flex', alignItems:'center', gap:8, fontWeight:600, fontSize:14 }}>
            <Icons.Diff size={16}/> Text Diff
          </div>
          <div style={{ fontSize:11.5, color:'var(--text-3)', marginTop:4 }}>Comparação unificada</div>
        </div>
        <Group title="Whitespace">
          <Check on>Ignorar espaços</Check>
          <Check on>Ignorar tabs</Check>
          <Check>Espaços no fim de linha</Check>
          <Check>Linhas em branco</Check>
        </Group>
        <Group title="Quebras de linha">
          <Check on>Normalizar CRLF / LF</Check>
          <Check>Ignorar quebras</Check>
        </Group>
        <Group title="Texto">
          <Check>Ignorar case</Check>
          <Check>Ignorar pontuação</Check>
          <Check on>Destacar caractere</Check>
        </Group>
        <Group title="Visualização">
          <div style={{ display:'flex', gap:6, marginTop:2 }}>
            <button className="btn-sm" style={{ flex:1, border:'1px solid var(--border-strong)', borderRadius:6, padding:'6px 0', background:'#fff' }}>Lado a lado</button>
            <button className="btn-sm" style={{ flex:1, border:'1px solid var(--accent)', borderRadius:6, padding:'6px 0', background:'var(--accent-soft)', color:'var(--accent)', fontWeight:600 }}>Unificado</button>
          </div>
        </Group>
        <div style={{ flex:1 }}/>
        <button className="btn btn-primary" style={{ justifyContent:'center' }}>
          <Icons.Bolt size={13}/> Recalcular
        </button>
      </aside>

      {/* Main */}
      <main style={{ padding:24, display:'flex', flexDirection:'column', gap:14, minWidth:0 }}>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <div style={{ fontSize:16, fontWeight:600 }}>Diff unificado</div>
          <span className="chip chip-accent">5 hunks</span>
          <span className="chip"><span style={{ width:6, height:6, borderRadius:'50%', background:'var(--add)' }}/>+4</span>
          <span className="chip"><span style={{ width:6, height:6, borderRadius:'50%', background:'var(--del)' }}/>−4</span>
          <div style={{ flex:1 }}/>
          <button className="btn btn-sm"><Icons.ArrowLeftRight size={12}/> Inverter</button>
          <button className="btn btn-sm"><Icons.Copy size={12}/> Copiar patch</button>
          <button className="btn btn-sm"><Icons.Download size={12}/> .diff</button>
        </div>

        <div className="pane" style={{ flex:1, display:'flex', flexDirection:'column', minHeight:0 }}>
          <div className="pane-h" style={{ gap:14 }}>
            <span className="mono" style={{ fontSize:11.5 }}>main.js</span>
            <span style={{ color:'var(--text-3)' }}>@@ -1,5 +1,5 @@</span>
            <div style={{ flex:1 }}/>
            <span style={{ color:'var(--text-3)' }}>UTF-8 · LF</span>
          </div>
          <div className="code" style={{ padding:'14px 0', flex:1, overflow:'auto' }}>
            {HI_A.map((chunks, i) => (
              <React.Fragment key={i}>
                {chunks.some(c=>c.k==='r') && (
                  <div className="ln del">
                    <div className="num">{i+1}</div>
                    <div className="mk">−</div>
                    <div><HiLine chunks={chunks}/></div>
                  </div>
                )}
                {HI_B[i].some(c=>c.k==='a') && (
                  <div className="ln add">
                    <div className="num">{i+1}</div>
                    <div className="mk">+</div>
                    <div><HiLine chunks={HI_B[i]}/></div>
                  </div>
                )}
                {!chunks.some(c=>c.k==='r') && !HI_B[i].some(c=>c.k==='a') && (
                  <div className="ln">
                    <div className="num">{i+1}</div>
                    <div className="mk"> </div>
                    <div>{chunks.map(c=>c.t).join('')}</div>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

// ============================================================
// V3 — Stacked inputs collapsible, big diff result with minimap
// ============================================================
function DiffV3() {
  return (
    <div className="td" style={{ padding:24, height:'100%', display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
      <DiffStyles />
      {/* Left col: two inputs stacked */}
      <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
        <div style={{ display:'flex', alignItems:'baseline', gap:10 }}>
          <div style={{ fontSize:16, fontWeight:600 }}>Entradas</div>
          <div style={{ fontSize:12, color:'var(--text-3)' }}>Cole ou arraste os textos</div>
        </div>
        <div className="pane" style={{ flex:1, display:'flex', flexDirection:'column' }}>
          <div className="pane-h">
            <span style={{ width:7, height:7, borderRadius:'50%', background:'var(--del)' }}/>
            <span className="name">A</span>
            <span style={{ color:'var(--text-3)' }}>· Original</span>
            <div style={{ flex:1 }}/>
            <span style={{ fontSize:11, color:'var(--text-3)' }}>142 / 4000</span>
            <button className="btn-ghost" style={{ padding:4 }}><Icons.Trash size={13}/></button>
          </div>
          <textarea
            className="mono"
            defaultValue={SAMPLE_A}
            style={{ border:'none', outline:'none', padding:'12px 14px', flex:1, fontSize:12.5, lineHeight:1.6, background:'#fff', color:'var(--text)' }}
          />
        </div>
        <div className="pane" style={{ flex:1, display:'flex', flexDirection:'column' }}>
          <div className="pane-h">
            <span style={{ width:7, height:7, borderRadius:'50%', background:'var(--add)' }}/>
            <span className="name">B</span>
            <span style={{ color:'var(--text-3)' }}>· Modificado</span>
            <div style={{ flex:1 }}/>
            <span style={{ fontSize:11, color:'var(--text-3)' }}>168 / 4000</span>
            <button className="btn-ghost" style={{ padding:4 }}><Icons.Trash size={13}/></button>
          </div>
          <textarea
            className="mono"
            defaultValue={SAMPLE_B}
            style={{ border:'none', outline:'none', padding:'12px 14px', flex:1, fontSize:12.5, lineHeight:1.6, background:'#fff', color:'var(--text)' }}
          />
        </div>
        {/* Inline options strip */}
        <div style={{ display:'flex', gap:6, flexWrap:'wrap', padding:'8px 4px' }}>
          <button className="toggle on"><span className="dot"/>espaços</button>
          <button className="toggle on"><span className="dot"/>quebras</button>
          <button className="toggle"><span className="dot"/>case</button>
          <button className="toggle"><span className="dot"/>pontuação</button>
          <button className="toggle"><span className="dot"/>acentos</button>
          <div style={{ flex:1 }}/>
          <button className="btn btn-primary btn-sm"><Icons.Diff size={12}/> Comparar</button>
        </div>
      </div>

      {/* Right col: diff result + minimap */}
      <div style={{ display:'flex', flexDirection:'column', gap:12, minWidth:0 }}>
        <div style={{ display:'flex', alignItems:'baseline', gap:10 }}>
          <div style={{ fontSize:16, fontWeight:600 }}>Resultado</div>
          <span className="chip chip-accent">4 alterações</span>
          <div style={{ flex:1 }}/>
          <div style={{ display:'flex', alignItems:'center', gap:8, fontSize:12, color:'var(--text-3)' }}>
            <Icons.Chevron size={12}/> 1 / 4
          </div>
        </div>
        <div className="pane" style={{ flex:1, display:'grid', gridTemplateColumns:'1fr 12px', minHeight:0 }}>
          <div className="code" style={{ padding:'12px 0', overflow:'auto' }}>
            {HI_A.map((chunks, i) => {
              const hasDel = chunks.some(c=>c.k==='r');
              const hasAdd = HI_B[i].some(c=>c.k==='a');
              return (
                <React.Fragment key={i}>
                  {hasDel && (
                    <div className="ln del">
                      <div className="num">{i+1}</div>
                      <div className="mk">−</div>
                      <div><HiLine chunks={chunks}/></div>
                    </div>
                  )}
                  {hasAdd && (
                    <div className="ln add">
                      <div className="num">{i+1}</div>
                      <div className="mk">+</div>
                      <div><HiLine chunks={HI_B[i]}/></div>
                    </div>
                  )}
                  {!hasDel && !hasAdd && (
                    <div className="ln">
                      <div className="num">{i+1}</div>
                      <div className="mk"> </div>
                      <div>{chunks.map(c=>c.t).join('')}</div>
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
          {/* minimap */}
          <div style={{ background:'var(--surface)', borderLeft:'1px solid var(--border)', padding:'12px 0', display:'flex', flexDirection:'column', gap:3 }}>
            {[0,1,2,3,4,5,6,7,8].map(i => {
              const c = i<4 ? (i%2===0 ? 'var(--del)' : 'var(--add)') : 'var(--border)';
              return <div key={i} style={{ height:8, background:c, marginRight:2 }}/>;
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// V4 — Single horizontal canvas with center diff "river" between texts
// ============================================================
function DiffV4() {
  return (
    <div className="td" style={{ padding:24, height:'100%', display:'flex', flexDirection:'column', gap:16, background:'var(--surface)' }}>
      <DiffStyles />
      <style>{`
        .td .river { display:grid; grid-template-columns: 1fr 56px 1fr; align-items:stretch; gap:0; }
        .td .river .col { background:#fff; border:1px solid var(--border); }
        .td .river .colL { border-top-left-radius:var(--radius); border-bottom-left-radius:var(--radius); border-right:none; }
        .td .river .colR { border-top-right-radius:var(--radius); border-bottom-right-radius:var(--radius); border-left:none; }
        .td .river .bridge { background:var(--surface); border-top:1px solid var(--border); border-bottom:1px solid var(--border); position:relative; }
        .td .river .bridge svg { width:100%; height:100%; display:block; }
      `}</style>

      {/* Header card */}
      <div style={{ display:'flex', alignItems:'center', gap:14, padding:'14px 18px', background:'#fff', border:'1px solid var(--border)', borderRadius:'var(--radius)' }}>
        <div style={{ width:32, height:32, borderRadius:8, background:'var(--accent-soft)', color:'var(--accent)', display:'flex', alignItems:'center', justifyContent:'center' }}>
          <Icons.Diff size={16}/>
        </div>
        <div>
          <div style={{ fontWeight:600, fontSize:14 }}>Diferença de texto</div>
          <div style={{ fontSize:12, color:'var(--text-3)' }}>4 mudanças encontradas · char-level</div>
        </div>
        <div className="divider divider-v" style={{ height:24, margin:'0 8px' }}/>
        <div style={{ display:'flex', alignItems:'center', gap:6, flexWrap:'wrap' }}>
          <button className="toggle on"><span className="dot"/>Espaços</button>
          <button className="toggle on"><span className="dot"/>Quebras</button>
          <button className="toggle"><span className="dot"/>Case</button>
          <button className="toggle"><span className="dot"/>Pontuação</button>
        </div>
        <div style={{ flex:1 }}/>
        <div style={{ display:'flex', gap:8 }}>
          <button className="btn btn-sm"><Icons.ArrowLeftRight size={12}/></button>
          <button className="btn btn-sm"><Icons.Copy size={12}/></button>
          <button className="btn btn-primary btn-sm"><Icons.Bolt size={12}/> Comparar</button>
        </div>
      </div>

      {/* River layout */}
      <div className="river" style={{ flex:1, minHeight:0 }}>
        {/* Left */}
        <div className="col colL" style={{ display:'flex', flexDirection:'column' }}>
          <div className="pane-h" style={{ borderBottom:'1px solid var(--border)' }}>
            <span style={{ width:7, height:7, borderRadius:'50%', background:'var(--del)' }}/>
            <span className="name">Antes</span>
            <div style={{ flex:1 }}/>
            <span style={{ color:'var(--text-3)' }}>5 linhas</span>
          </div>
          <div className="code" style={{ padding:'12px 0', flex:1 }}>
            {HI_A.map((chunks, i) => (
              <div key={i} className={`ln ${chunks.some(c=>c.k==='r') ? 'del' : ''}`}>
                <div className="num">{i+1}</div>
                <div className="mk">{chunks.some(c=>c.k==='r') ? '−' : ' '}</div>
                <div><HiLine chunks={chunks}/></div>
              </div>
            ))}
          </div>
        </div>

        {/* Bridge */}
        <div className="bridge">
          <svg viewBox="0 0 56 200" preserveAspectRatio="none">
            {/* connector ribbons aligned to line indexes */}
            {[0,1,2,3].map(i => {
              const y = 14 + i * 35;
              return (
                <path key={i} d={`M0 ${y} C 28 ${y}, 28 ${y}, 56 ${y}`} stroke="var(--accent)" strokeOpacity="0.35" strokeWidth="1.5" fill="none"/>
              );
            })}
            {[0,1,2,3].map(i => {
              const y = 14 + i * 35;
              return <circle key={i} cx="28" cy={y} r="2" fill="var(--accent)"/>;
            })}
          </svg>
          {/* count badge */}
          <div style={{ position:'absolute', top:'50%', left:'50%', transform:'translate(-50%, -50%)', background:'#fff', border:'1px solid var(--border)', borderRadius:999, padding:'4px 8px', fontSize:11, fontWeight:600, color:'var(--accent)' }}>
            4
          </div>
        </div>

        {/* Right */}
        <div className="col colR" style={{ display:'flex', flexDirection:'column' }}>
          <div className="pane-h" style={{ borderBottom:'1px solid var(--border)' }}>
            <span style={{ width:7, height:7, borderRadius:'50%', background:'var(--add)' }}/>
            <span className="name">Depois</span>
            <div style={{ flex:1 }}/>
            <span style={{ color:'var(--text-3)' }}>5 linhas</span>
          </div>
          <div className="code" style={{ padding:'12px 0', flex:1 }}>
            {HI_B.map((chunks, i) => (
              <div key={i} className={`ln ${chunks.some(c=>c.k==='a') ? 'add' : ''}`}>
                <div className="num">{i+1}</div>
                <div className="mk">{chunks.some(c=>c.k==='a') ? '+' : ' '}</div>
                <div><HiLine chunks={chunks}/></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { DiffV1, DiffV2, DiffV3, DiffV4 });
