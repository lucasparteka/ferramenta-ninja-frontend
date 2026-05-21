/* eslint-disable */
// 4 variations of a JSON formatter tool. Light theme, Inter.

const RAW_JSON = `{"id":"u_8132","name":"Aurora Lemos","active":true,"roles":["admin","editor"],"profile":{"email":"aurora@empresa.com","since":"2024-03-12","metrics":{"posts":142,"views":58210}},"prefs":null}`;

// Formatted line model with token roles
const FMT = [
  { i: 0, t: [{k:'p',v:'{'}] },
  { i: 1, t: [{k:'sp',v:'  '},{k:'key',v:'"id"'},{k:'p',v:': '},{k:'s',v:'"u_8132"'},{k:'p',v:','}] },
  { i: 2, t: [{k:'sp',v:'  '},{k:'key',v:'"name"'},{k:'p',v:': '},{k:'s',v:'"Aurora Lemos"'},{k:'p',v:','}] },
  { i: 3, t: [{k:'sp',v:'  '},{k:'key',v:'"active"'},{k:'p',v:': '},{k:'b',v:'true'},{k:'p',v:','}] },
  { i: 4, t: [{k:'sp',v:'  '},{k:'key',v:'"roles"'},{k:'p',v:': ['},{k:'s',v:'"admin"'},{k:'p',v:', '},{k:'s',v:'"editor"'},{k:'p',v:'],'}] },
  { i: 5, t: [{k:'sp',v:'  '},{k:'key',v:'"profile"'},{k:'p',v:': {'}] },
  { i: 6, t: [{k:'sp',v:'    '},{k:'key',v:'"email"'},{k:'p',v:': '},{k:'s',v:'"aurora@empresa.com"'},{k:'p',v:','}] },
  { i: 7, t: [{k:'sp',v:'    '},{k:'key',v:'"since"'},{k:'p',v:': '},{k:'s',v:'"2024-03-12"'},{k:'p',v:','}] },
  { i: 8, t: [{k:'sp',v:'    '},{k:'key',v:'"metrics"'},{k:'p',v:': {'}] },
  { i: 9, t: [{k:'sp',v:'      '},{k:'key',v:'"posts"'},{k:'p',v:': '},{k:'n',v:'142'},{k:'p',v:','}] },
  { i:10, t: [{k:'sp',v:'      '},{k:'key',v:'"views"'},{k:'p',v:': '},{k:'n',v:'58210'}] },
  { i:11, t: [{k:'sp',v:'    '},{k:'p',v:'}'}] },
  { i:12, t: [{k:'sp',v:'  '},{k:'p',v:'},'}] },
  { i:13, t: [{k:'sp',v:'  '},{k:'key',v:'"prefs"'},{k:'p',v:': '},{k:'nu',v:'null'}] },
  { i:14, t: [{k:'p',v:'}'}] },
];

const TOKEN_CLASS = { key:'tok-key', s:'tok-s', n:'tok-n', b:'tok-b', nu:'tok-nu', p:'tok-p', sp:'tok-sp' };

function JsonStyles() {
  return (
    <style>{`
      .jf { font-family: var(--font); color: var(--text); background: var(--bg); }
      .jf .pane { background:#fff; border:1px solid var(--border); border-radius:var(--radius); overflow:hidden; display:flex; flex-direction:column; }
      .jf .pane-h { display:flex; align-items:center; gap:10px; padding:10px 14px; border-bottom:1px solid var(--border); background: var(--surface); font-size:12px; color:var(--text-2); }
      .jf .pane-h .name { color:var(--text); font-weight:600; }
      .jf .code { font-family: var(--mono); font-size:12.5px; line-height:1.75; }
      .jf .code .ln { display:grid; grid-template-columns: 40px 16px 1fr; }
      .jf .code .ln .num { color: var(--text-4); text-align:right; padding-right:10px; user-select:none; }
      .jf .code .ln .fold { color: var(--text-4); display:flex; align-items:center; justify-content:center; cursor:pointer; }
      .jf .tok-key { color: oklch(0.45 0.16 270); }
      .jf .tok-s { color: oklch(0.50 0.15 145); }
      .jf .tok-n { color: oklch(0.55 0.18 25); }
      .jf .tok-b { color: oklch(0.55 0.18 290); font-weight:500; }
      .jf .tok-nu { color: var(--text-3); font-style:italic; }
      .jf .tok-p { color: var(--text-3); }
      .jf .tok-sp { white-space:pre; }
    `}</style>
  );
}

function Code({ lines = FMT, withFold = true }) {
  const foldable = new Set([4, 5, 8]);
  return (
    <div className="code" style={{ padding:'10px 0' }}>
      {lines.map((l) => (
        <div key={l.i} className="ln">
          <div className="num">{l.i + 1}</div>
          <div className="fold">{withFold && foldable.has(l.i) ? <Icons.Chevron size={10}/> : null}</div>
          <div>
            {l.t.map((tk, idx) => (
              <span key={idx} className={TOKEN_CLASS[tk.k]}>{tk.v}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// Tree representation
const TREE = [
  { d:0, label:'root', type:'object', count:6, open:true },
  { d:1, key:'id', val:'"u_8132"', type:'string' },
  { d:1, key:'name', val:'"Aurora Lemos"', type:'string' },
  { d:1, key:'active', val:'true', type:'bool' },
  { d:1, key:'roles', type:'array', count:2, open:true },
  { d:2, key:'0', val:'"admin"', type:'string' },
  { d:2, key:'1', val:'"editor"', type:'string' },
  { d:1, key:'profile', type:'object', count:3, open:true },
  { d:2, key:'email', val:'"aurora@empresa.com"', type:'string' },
  { d:2, key:'since', val:'"2024-03-12"', type:'string' },
  { d:2, key:'metrics', type:'object', count:2, open:false },
  { d:1, key:'prefs', val:'null', type:'null' },
];

function TypeBadge({ type }) {
  const map = {
    string: { c:'oklch(0.50 0.15 145)', l:'str' },
    bool:   { c:'oklch(0.55 0.18 290)', l:'bool' },
    null:   { c:'var(--text-3)', l:'null' },
    object: { c:'oklch(0.45 0.16 270)', l:'obj' },
    array:  { c:'oklch(0.55 0.16 50)',  l:'arr' },
  };
  const s = map[type] || map.string;
  return <span style={{ fontFamily:'var(--mono)', fontSize:10, color:s.c, padding:'1px 5px', borderRadius:3, background:`color-mix(in oklab, ${s.c} 10%, transparent)` }}>{s.l}</span>;
}

function Tree() {
  return (
    <div style={{ fontFamily:'var(--mono)', fontSize:12, padding:'8px 6px' }}>
      {TREE.map((n, i) => (
        <div key={i} style={{ display:'flex', alignItems:'center', gap:6, paddingLeft: 4 + n.d * 14, height:24 }}>
          {(n.type==='object' || n.type==='array') ? (
            <span style={{ color:'var(--text-3)', width:10, display:'inline-block' }}>{n.open ? '▾' : '▸'}</span>
          ) : <span style={{ width:10 }}/>}
          <span style={{ color: n.d===0 ? 'var(--text-3)' : 'oklch(0.45 0.16 270)' }}>{n.key ?? 'root'}</span>
          {n.val && <><span style={{ color:'var(--text-3)' }}>:</span><span className={
            n.type==='string' ? 'tok-s' : n.type==='bool' ? 'tok-b' : n.type==='null' ? 'tok-nu' : 'tok-n'
          } style={{
            color: n.type==='string' ? 'oklch(0.50 0.15 145)' : n.type==='bool' ? 'oklch(0.55 0.18 290)' : n.type==='null' ? 'var(--text-3)' : 'oklch(0.55 0.18 25)',
            fontStyle: n.type==='null' ? 'italic' : 'normal'
          }}>{n.val}</span></>}
          {n.count !== undefined && (
            <span style={{ marginLeft:6, color:'var(--text-4)', fontSize:11 }}>{n.type === 'array' ? `[${n.count}]` : `{${n.count}}`}</span>
          )}
          <div style={{ flex:1 }}/>
          <TypeBadge type={n.type}/>
        </div>
      ))}
    </div>
  );
}

// ============================================================
// V1 — Split editor (input → output), toolbar above, status bar below
// ============================================================
function JsonV1() {
  return (
    <div className="jf" style={{ padding:24, height:'100%', display:'flex', flexDirection:'column', gap:14 }}>
      <JsonStyles />
      <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between' }}>
        <div>
          <div style={{ fontSize:18, fontWeight:600, letterSpacing:'-0.01em' }}>JSON Formatter</div>
          <div style={{ fontSize:12.5, color:'var(--text-3)', marginTop:2 }}>Cole o JSON à esquerda, veja formatado à direita.</div>
        </div>
        <div style={{ display:'flex', gap:8 }}>
          <button className="btn"><Icons.Upload size={13}/> Carregar</button>
          <button className="btn"><Icons.Eye size={13}/> Pré-visualizar</button>
          <button className="btn btn-primary"><Icons.Bolt size={13}/> Formatar</button>
        </div>
      </div>

      {/* Toolbar */}
      <div style={{ display:'flex', alignItems:'center', gap:8, padding:'10px 12px', background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--radius)' }}>
        <span className="label" style={{ marginRight:4 }}>Indentação</span>
        <div style={{ display:'flex', border:'1px solid var(--border-strong)', borderRadius:6, overflow:'hidden', background:'#fff' }}>
          {['2', '4', 'Tab', 'Minify'].map((l, i) => (
            <button key={l} className="btn-sm" style={{ padding:'5px 10px', borderLeft: i ? '1px solid var(--border)' : 'none', background: i===0 ? 'var(--accent-soft)' : '#fff', color: i===0 ? 'var(--accent)' : 'var(--text)', fontWeight: i===0 ? 600 : 500 }}>{l}</button>
          ))}
        </div>
        <div className="divider divider-v" style={{ height:18, margin:'0 6px' }}/>
        <button className="toggle on"><span className="dot"/>Ordenar chaves</button>
        <button className="toggle on"><span className="dot"/>Validar</button>
        <button className="toggle"><span className="dot"/>Escapar Unicode</button>
        <button className="toggle"><span className="dot"/>Remover null</button>
        <div style={{ flex:1 }}/>
        <button className="btn btn-sm"><Icons.ArrowLeftRight size={12}/></button>
        <button className="btn btn-sm"><Icons.Copy size={12}/> Copiar</button>
      </div>

      {/* Split */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14, flex:1, minHeight:0 }}>
        <div className="pane">
          <div className="pane-h">
            <span className="name">Entrada</span>
            <span className="chip mono" style={{ fontSize:10.5 }}>raw · 218 bytes</span>
            <div style={{ flex:1 }}/>
            <Icons.Trash size={13}/>
          </div>
          <textarea
            className="mono"
            defaultValue={RAW_JSON}
            spellCheck={false}
            style={{ border:'none', outline:'none', padding:'12px 14px', flex:1, fontSize:12.5, lineHeight:1.7, background:'#fff', color:'var(--text)' }}
          />
        </div>
        <div className="pane">
          <div className="pane-h">
            <span className="name">Formatado</span>
            <span className="chip" style={{ background:'var(--add-soft)', color:'var(--add)' }}>
              <Icons.Check size={10}/> JSON válido
            </span>
            <div style={{ flex:1 }}/>
            <span style={{ color:'var(--text-3)' }}>15 linhas</span>
          </div>
          <div style={{ flex:1, overflow:'auto' }}><Code/></div>
        </div>
      </div>

      {/* Status */}
      <div style={{ display:'flex', alignItems:'center', gap:14, padding:'8px 14px', background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--radius)', fontSize:11.5, color:'var(--text-3)' }}>
        <span><Icons.Check size={11}/> Sem erros</span>
        <span>Profundidade: 4</span>
        <span>11 chaves · 2 arrays</span>
        <span>1 valor null</span>
        <div style={{ flex:1 }}/>
        <span>UTF-8</span>
        <span>·</span>
        <span>Formatado em 4ms</span>
      </div>
    </div>
  );
}

// ============================================================
// V2 — Tree explorer + editor, options as pills above
// ============================================================
function JsonV2() {
  return (
    <div className="jf" style={{ padding:24, height:'100%', display:'flex', flexDirection:'column', gap:14, background:'var(--surface)' }}>
      <JsonStyles />
      {/* Pill toolbar floating-card style */}
      <div style={{ display:'flex', alignItems:'center', gap:12, padding:'12px 18px', background:'#fff', border:'1px solid var(--border)', borderRadius:'999px', boxShadow:'var(--shadow)' }}>
        <div style={{ display:'flex', alignItems:'center', gap:8, fontWeight:600, fontSize:14 }}>
          <Icons.Json size={16}/> JSON
        </div>
        <div className="divider divider-v" style={{ height:18 }}/>
        <button className="toggle on"><span className="dot"/>Formatar</button>
        <button className="toggle"><span className="dot"/>Minificar</button>
        <button className="toggle on"><span className="dot"/>Validar</button>
        <button className="toggle on"><span className="dot"/>Ordenar</button>
        <div className="divider divider-v" style={{ height:18 }}/>
        <span style={{ fontSize:12, color:'var(--text-3)' }}>Indent</span>
        <div style={{ display:'flex', border:'1px solid var(--border)', borderRadius:999, overflow:'hidden' }}>
          {['2','4','\\t'].map((l, i) => (
            <button key={l} style={{ padding:'4px 12px', background: i===0 ? 'var(--accent)' : '#fff', color: i===0 ? '#fff' : 'var(--text-2)', fontWeight:500, fontSize:12 }}>{l}</button>
          ))}
        </div>
        <div style={{ flex:1 }}/>
        <button className="btn btn-sm"><Icons.Copy size={12}/></button>
        <button className="btn btn-primary btn-sm"><Icons.Bolt size={12}/> Aplicar</button>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:14, flex:1, minHeight:0 }}>
        {/* Editor */}
        <div className="pane">
          <div className="pane-h">
            <span className="name">Editor</span>
            <span className="chip mono" style={{ fontSize:10.5 }}>15 linhas · 218 bytes</span>
            <div style={{ flex:1 }}/>
            <div style={{ display:'flex', alignItems:'center', gap:4, color:'var(--add)' }}>
              <Icons.Check size={12}/> <span style={{ fontSize:11.5, fontWeight:500 }}>Válido</span>
            </div>
          </div>
          <div style={{ flex:1, overflow:'auto', background:'#fff' }}><Code/></div>
        </div>
        {/* Tree */}
        <div className="pane">
          <div className="pane-h">
            <Icons.Tree size={13}/>
            <span className="name">Árvore</span>
            <span className="chip">12 nós</span>
            <div style={{ flex:1 }}/>
            <button className="btn-ghost btn-sm" style={{ color:'var(--text-3)' }}>Expandir tudo</button>
          </div>
          <div style={{ flex:1, overflow:'auto', background:'#fff' }}><Tree/></div>
          <div style={{ borderTop:'1px solid var(--border)', padding:'10px 14px', background:'var(--surface)', display:'flex', gap:14, fontSize:11.5, color:'var(--text-3)' }}>
            <span><b style={{ color:'var(--text)' }}>4</b> profundidade</span>
            <span><b style={{ color:'var(--text)' }}>11</b> chaves</span>
            <span><b style={{ color:'var(--text)' }}>2</b> arrays</span>
            <span><b style={{ color:'var(--text)' }}>1</b> null</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// V3 — Single full-width editor with bottom action drawer
// ============================================================
function JsonV3() {
  return (
    <div className="jf" style={{ padding:24, height:'100%', display:'flex', flexDirection:'column', gap:14 }}>
      <JsonStyles />
      <div style={{ display:'flex', alignItems:'center', gap:14 }}>
        <div>
          <div style={{ fontSize:16, fontWeight:600 }}>Workbench JSON</div>
        </div>
        <span className="chip chip-accent"><Icons.Bolt size={11}/> Auto-formatar ativo</span>
        <div style={{ flex:1 }}/>
        {/* search */}
        <div style={{ display:'flex', alignItems:'center', gap:8, padding:'6px 10px', border:'1px solid var(--border-strong)', borderRadius:6, background:'#fff', width:280 }}>
          <Icons.Search size={13}/>
          <input placeholder="Buscar em chaves ou valores…" style={{ border:'none', outline:'none', flex:1, fontSize:12.5, background:'transparent' }}/>
          <span className="kbd">⌘F</span>
        </div>
      </div>

      <div className="pane" style={{ flex:1, minHeight:0, display:'grid', gridTemplateColumns:'1fr 220px' }}>
        {/* Editor */}
        <div style={{ display:'flex', flexDirection:'column', borderRight:'1px solid var(--border)' }}>
          <div className="pane-h">
            <span style={{ display:'flex', gap:6 }}>
              <span style={{ width:10, height:10, borderRadius:'50%', background:'#f3a4a4' }}/>
              <span style={{ width:10, height:10, borderRadius:'50%', background:'#f0cb6c' }}/>
              <span style={{ width:10, height:10, borderRadius:'50%', background:'#a3d49d' }}/>
            </span>
            <span className="mono" style={{ fontSize:11.5, marginLeft:8 }}>response.json</span>
            <div style={{ flex:1 }}/>
            <span style={{ color:'var(--text-3)' }}>Ln 11, Col 18</span>
          </div>
          <div style={{ flex:1, overflow:'auto' }}><Code/></div>
        </div>

        {/* Sidebar with stats / outline */}
        <div style={{ display:'flex', flexDirection:'column', background:'var(--surface)' }}>
          <div style={{ padding:'14px 14px 8px' }}>
            <div className="label" style={{ marginBottom:8 }}>Estatísticas</div>
            <div style={{ display:'flex', flexDirection:'column', gap:6, fontSize:12 }}>
              {[
                ['Tamanho', '218 B'],
                ['Após format.', '286 B'],
                ['Profundidade', '4'],
                ['Chaves', '11'],
                ['Arrays', '2'],
                ['Tipos', '4'],
              ].map(([l, v]) => (
                <div key={l} style={{ display:'flex', justifyContent:'space-between', color:'var(--text-2)' }}>
                  <span>{l}</span><b style={{ color:'var(--text)' }}>{v}</b>
                </div>
              ))}
            </div>
          </div>
          <div style={{ borderTop:'1px solid var(--border)', padding:'14px' }}>
            <div className="label" style={{ marginBottom:8 }}>Tipos</div>
            <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
              {[
                ['string', 5, 'oklch(0.50 0.15 145)'],
                ['number', 2, 'oklch(0.55 0.18 25)'],
                ['boolean', 1, 'oklch(0.55 0.18 290)'],
                ['null', 1, 'var(--text-3)'],
                ['object', 3, 'oklch(0.45 0.16 270)'],
                ['array', 1, 'oklch(0.55 0.16 50)'],
              ].map(([l, n, c]) => (
                <div key={l} style={{ display:'flex', alignItems:'center', gap:8 }}>
                  <span style={{ width:8, height:8, borderRadius:2, background:c }}/>
                  <span style={{ fontSize:12, color:'var(--text-2)' }}>{l}</span>
                  <div style={{ flex:1 }}/>
                  <span style={{ fontSize:11, color:'var(--text-3)' }}>{n}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Action drawer */}
      <div style={{ display:'flex', alignItems:'center', gap:8, padding:'10px 14px', background:'#fff', border:'1px solid var(--border)', borderRadius:'var(--radius)' }}>
        <span className="label">Ações</span>
        {[
          ['Formatar', true],
          ['Minificar', false],
          ['Ordenar chaves', false],
          ['Escapar', false],
          ['Para YAML', false],
          ['Para CSV', false],
          ['Diff vs anterior', false],
        ].map(([l, on]) => (
          <button key={l} className={`toggle ${on?'on':''}`}><span className="dot"/>{l}</button>
        ))}
        <div style={{ flex:1 }}/>
        <span className="kbd">⌘⏎</span>
        <button className="btn btn-primary"><Icons.Bolt size={13}/> Executar</button>
      </div>
    </div>
  );
}

// ============================================================
// V4 — Three-pane workbench: input + formatted + tree, with snippet rail
// ============================================================
function JsonV4() {
  return (
    <div className="jf" style={{ height:'100%', display:'grid', gridTemplateColumns:'220px 1fr', background:'var(--surface)' }}>
      <JsonStyles />
      {/* Rail */}
      <aside style={{ background:'#fff', borderRight:'1px solid var(--border)', padding:'18px 14px', display:'flex', flexDirection:'column', gap:18 }}>
        <div style={{ display:'flex', alignItems:'center', gap:8, fontWeight:600 }}>
          <Icons.Json size={16}/> Workbench
        </div>
        <div>
          <div className="label" style={{ marginBottom:8 }}>Histórico</div>
          <div style={{ display:'flex', flexDirection:'column', gap:2 }}>
            {[
              ['response.json', 'agora', true],
              ['user-payload', '2 min', false],
              ['mock-orders', '1 h', false],
              ['fixture.json', 'ontem', false],
            ].map(([n, t, on]) => (
              <button key={n} style={{ display:'flex', alignItems:'center', gap:8, padding:'6px 8px', borderRadius:6, background: on ? 'var(--accent-soft)' : 'transparent', color: on ? 'var(--accent)' : 'var(--text-2)', fontWeight: on ? 600 : 500, textAlign:'left', fontSize:12.5 }}>
                <Icons.History size={12}/>
                <span style={{ flex:1, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{n}</span>
                <span style={{ fontSize:11, color:'var(--text-4)' }}>{t}</span>
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="label" style={{ marginBottom:8 }}>Snippets</div>
          <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
            {['Esquema OpenAPI', 'Erro padrão', 'Configuração CI', 'package.json'].map(s => (
              <button key={s} className="btn-sm" style={{ display:'flex', justifyContent:'flex-start', padding:'6px 8px', border:'1px dashed var(--border)', borderRadius:6, color:'var(--text-2)', textAlign:'left', background:'transparent' }}>
                <span style={{ marginRight:6, color:'var(--text-4)' }}>{'{ }'}</span>{s}
              </button>
            ))}
          </div>
        </div>
        <div style={{ flex:1 }}/>
        <button className="btn"><Icons.Plus size={12}/> Novo documento</button>
      </aside>

      {/* Workspace */}
      <main style={{ padding:18, display:'flex', flexDirection:'column', gap:14, minWidth:0 }}>
        {/* Header */}
        <div style={{ display:'flex', alignItems:'center', gap:12 }}>
          <div>
            <div style={{ fontSize:15, fontWeight:600 }}>response.json</div>
            <div style={{ fontSize:11.5, color:'var(--text-3)' }}>Editado agora · não salvo</div>
          </div>
          <span className="chip" style={{ background:'var(--add-soft)', color:'var(--add)' }}>
            <Icons.Check size={10}/> Válido
          </span>
          <div style={{ flex:1 }}/>
          <button className="btn btn-sm"><Icons.Download size={12}/></button>
          <button className="btn btn-sm"><Icons.Copy size={12}/></button>
          <button className="btn btn-primary btn-sm"><Icons.Bolt size={12}/> Formatar</button>
        </div>

        {/* Three columns */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1.1fr 0.9fr', gap:12, flex:1, minHeight:0 }}>
          <div className="pane">
            <div className="pane-h">
              <span className="name">Entrada</span>
              <div style={{ flex:1 }}/>
              <span style={{ color:'var(--text-3)', fontSize:11 }}>raw</span>
            </div>
            <textarea
              className="mono"
              defaultValue={RAW_JSON}
              spellCheck={false}
              style={{ border:'none', outline:'none', padding:'12px 14px', flex:1, fontSize:12, lineHeight:1.7, background:'#fff' }}
            />
          </div>
          <div className="pane">
            <div className="pane-h">
              <span className="name">Saída</span>
              <span className="chip mono" style={{ fontSize:10.5 }}>indent 2</span>
              <div style={{ flex:1 }}/>
              <Icons.Copy size={13}/>
            </div>
            <div style={{ flex:1, overflow:'auto', background:'#fff' }}><Code/></div>
          </div>
          <div className="pane">
            <div className="pane-h">
              <Icons.Tree size={13}/>
              <span className="name">Árvore</span>
              <div style={{ flex:1 }}/>
              <span style={{ color:'var(--text-3)', fontSize:11 }}>12 nós</span>
            </div>
            <div style={{ flex:1, overflow:'auto', background:'#fff' }}><Tree/></div>
          </div>
        </div>
      </main>
    </div>
  );
}

Object.assign(window, { JsonV1, JsonV2, JsonV3, JsonV4 });
