/* eslint-disable */
// 8 toolbar concepts. Each artboard is 1280×280: toolbar on top + dim content preview to give context.

function TbStyles() {
  return (
    <style>{`
      .tb { font-family: var(--font); color: var(--text); background: var(--bg); height:100%; display:flex; flex-direction:column; }
      .tb .stage { flex:1; padding:24px; background:#fff; display:flex; flex-direction:column; gap:16px; min-height:0; }
      .tb .preview { flex:1; min-height:0; border:1px dashed var(--border); border-radius:8px; padding:14px; background:var(--surface);
        display:grid; grid-template-columns: 1fr 1fr; gap:10px; }
      .tb .preview .ln { height:6px; background:var(--surface-2); border-radius:3px; }
      .tb .preview .ln.short { width:60%; }
      .tb .preview .ln.tiny  { width:30%; }
      .tb .group { display:flex; align-items:center; gap:2px; }
      .tb .group > button {
        display:flex; align-items:center; gap:6px;
        padding:7px 9px; border-radius:6px;
        font-size:12.5px; font-weight:500;
        color:var(--text-2); background:transparent; border:none;
      }
      .tb .group > button:hover { background:var(--surface-2); color:var(--text); }
      .tb .group > button.on {
        background: var(--accent-soft); color: var(--accent);
      }
      .tb .div { width:1px; height:18px; background:var(--border); margin:0 6px; flex:none; }
      .tb .titletag { font-size:11px; color:var(--text-4); text-transform:uppercase; letter-spacing:0.06em; font-weight:600; }
    `}</style>
  );
}

// Reused content area beneath each toolbar — same on all so the toolbar is the focus.
function Preview() {
  return (
    <div className="preview">
      <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
        <div className="ln" style={{ width:'40%', height:9 }}/>
        <div className="ln"/>
        <div className="ln"/>
        <div className="ln short"/>
        <div className="ln"/>
        <div className="ln tiny"/>
      </div>
      <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
        <div className="ln" style={{ width:'30%', height:9 }}/>
        <div className="ln short"/>
        <div className="ln"/>
        <div className="ln"/>
        <div className="ln tiny"/>
        <div className="ln short"/>
      </div>
    </div>
  );
}

// Generic icon helpers used across toolbars (already in Icons object).
// Common groupings: file, edit (undo/redo), format, view, share.

// ============================================================
// V1 — Classic flat: grouped actions with thin dividers, full-width
// ============================================================
function TbV1() {
  return (
    <div className="tb">
      <TbStyles />
      <div style={{ padding:'0 16px', height:52, display:'flex', alignItems:'center', gap:0, borderBottom:'1px solid var(--border)', background:'#fff' }}>
        <div className="group">
          <button title="Novo"><Icons.Plus size={14}/></button>
          <button title="Abrir"><Icons.Upload size={14}/></button>
          <button title="Salvar"><Icons.Download size={14}/></button>
        </div>
        <div className="div"/>
        <div className="group">
          <button title="Desfazer"><Icons.Refresh size={14}/></button>
          <button title="Refazer"><Icons.Refresh size={14} style={{ transform:'scaleX(-1)' }}/></button>
        </div>
        <div className="div"/>
        <div className="group">
          <button className="on"><Icons.Bolt size={13}/> Formatar</button>
          <button><Icons.Diff size={13}/> Comparar</button>
          <button><Icons.Eye2 size={13}/> Pré-visualizar</button>
        </div>
        <div className="div"/>
        <div className="group">
          <button><Icons.Search size={13}/> Buscar <span className="kbd" style={{ marginLeft:4 }}>⌘F</span></button>
        </div>
        <div style={{ flex:1 }}/>
        <div className="group">
          <button><Icons.Settings size={14}/></button>
          <button><Icons.Copy size={13}/> Compartilhar</button>
          <button className="on" style={{ background:'var(--accent)', color:'#fff', padding:'7px 14px' }}><Icons.Check size={13}/> Aplicar</button>
        </div>
      </div>
      <div className="stage" style={{ paddingTop:16 }}>
        <div className="titletag">Conceito 01 · Toolbar grupada com divisores 1px</div>
        <Preview />
      </div>
    </div>
  );
}

// ============================================================
// V2 — Floating pill toolbar (rounded, elevated)
// ============================================================
function TbV2() {
  return (
    <div className="tb" style={{ background:'var(--surface)' }}>
      <TbStyles />
      <div style={{ padding:'18px 24px', display:'flex', justifyContent:'center', background:'var(--surface)' }}>
        <div style={{
          display:'flex', alignItems:'center', gap:0,
          padding:'6px 8px',
          background:'#fff',
          borderRadius:999,
          border:'1px solid var(--border)',
          boxShadow:'0 8px 24px -10px rgba(15,15,18,0.18), 0 1px 0 rgba(15,15,18,0.04)',
        }}>
          <div style={{ display:'flex', alignItems:'center', gap:8, padding:'0 14px 0 10px' }}>
            <span style={{ width:24, height:24, borderRadius:'50%', background:'var(--accent)', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center' }}>
              <Icons.Bolt size={12}/>
            </span>
            <span style={{ fontSize:12.5, fontWeight:600 }}>Workbench</span>
          </div>
          <div style={{ width:1, height:22, background:'var(--border)' }}/>
          <div className="group" style={{ padding:'0 4px' }}>
            <button><Icons.Diff size={13}/></button>
            <button><Icons.Json size={13}/></button>
            <button className="on"><Icons.Eye2 size={13}/></button>
            <button><Icons.Tree size={13}/></button>
          </div>
          <div style={{ width:1, height:22, background:'var(--border)' }}/>
          <div className="group" style={{ padding:'0 4px' }}>
            <button>Char</button>
            <button className="on">Palavra</button>
            <button>Linha</button>
          </div>
          <div style={{ width:1, height:22, background:'var(--border)' }}/>
          <div className="group" style={{ padding:'0 4px' }}>
            <button title="Ignorar espaços"><Icons.Hash size={13}/></button>
            <button title="Ignorar quebras" className="on"><Icons.ArrowDown size={13}/></button>
            <button title="Ignorar case">Aa</button>
          </div>
          <div style={{ width:1, height:22, background:'var(--border)' }}/>
          <button style={{
            padding:'7px 16px', borderRadius:999, background:'var(--text)', color:'#fff', fontSize:12.5, fontWeight:600, border:'none',
            display:'flex', alignItems:'center', gap:6,
            margin:'0 2px',
          }}>
            <Icons.Bolt size={12}/> Comparar
          </button>
        </div>
      </div>
      <div className="stage" style={{ background:'transparent' }}>
        <div className="titletag">Conceito 02 · Pílula flutuante, contexto centralizado</div>
        <Preview />
      </div>
    </div>
  );
}

// ============================================================
// V3 — Two-row: row 1 = file/title + global actions; row 2 = options/segments
// ============================================================
function TbV3() {
  return (
    <div className="tb">
      <TbStyles />
      {/* Row 1: identity + global */}
      <div style={{ padding:'12px 20px', display:'flex', alignItems:'center', gap:14, borderBottom:'1px solid var(--border)' }}>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <div style={{ width:28, height:28, borderRadius:8, background:'var(--accent-soft)', color:'var(--accent)', display:'flex', alignItems:'center', justifyContent:'center' }}>
            <Icons.Json size={14}/>
          </div>
          <div>
            <div style={{ fontSize:13, fontWeight:600 }}>response.json</div>
            <div style={{ fontSize:11, color:'var(--text-3)' }}>Editado agora · 218 bytes</div>
          </div>
        </div>
        <span className="chip" style={{ background:'var(--add-soft)', color:'var(--add)' }}>
          <Icons.Check size={10}/> Válido
        </span>
        <div style={{ flex:1 }}/>
        <button className="btn btn-sm"><Icons.History size={12}/></button>
        <button className="btn btn-sm"><Icons.Copy size={12}/> Copiar</button>
        <button className="btn btn-sm"><Icons.Download size={12}/> Exportar</button>
        <div className="div"/>
        <button className="btn btn-primary btn-sm"><Icons.Bolt size={12}/> Formatar</button>
      </div>
      {/* Row 2: options */}
      <div style={{ padding:'10px 20px', display:'flex', alignItems:'center', gap:10, background:'var(--surface)', borderBottom:'1px solid var(--border)' }}>
        <span className="label">Indent</span>
        <div style={{ display:'flex', border:'1px solid var(--border-strong)', borderRadius:6, overflow:'hidden', background:'#fff' }}>
          {['2','4','Tab'].map((l, i) => (
            <button key={l} style={{ padding:'5px 10px', borderLeft: i ? '1px solid var(--border)' : 'none', background: i===0 ? 'var(--accent-soft)' : '#fff', color: i===0 ? 'var(--accent)' : 'var(--text-2)', fontSize:11.5, fontWeight: i===0 ? 600 : 500 }}>{l}</button>
          ))}
        </div>
        <div className="div"/>
        <button className="toggle on"><span className="dot"/>Ordenar chaves</button>
        <button className="toggle on"><span className="dot"/>Validar ao digitar</button>
        <button className="toggle"><span className="dot"/>Escapar Unicode</button>
        <button className="toggle"><span className="dot"/>Remover null</button>
        <div style={{ flex:1 }}/>
        <div style={{ display:'flex', alignItems:'center', gap:8, fontSize:11, color:'var(--text-3)' }}>
          <Icons.Hash size={11}/> 11 chaves · 4 profundidade
        </div>
      </div>
      <div className="stage">
        <div className="titletag">Conceito 03 · Duas linhas: identidade no topo, opções abaixo</div>
        <Preview />
      </div>
    </div>
  );
}

// ============================================================
// V4 — Dark contrast (single dark bar on light body)
// ============================================================
function TbV4() {
  return (
    <div className="tb" style={{ background:'var(--surface)' }}>
      <TbStyles />
      <div style={{ margin:'18px 24px', padding:'8px 12px', display:'flex', alignItems:'center', gap:10, background:'#16161a', borderRadius:12, color:'#fff' }}>
        <div style={{ display:'flex', alignItems:'center', gap:8, padding:'0 10px' }}>
          <Icons.Lock size={14}/>
          <span style={{ fontWeight:600, fontSize:13 }}>Gerador</span>
        </div>
        <div style={{ width:1, height:20, background:'rgba(255,255,255,0.12)' }}/>
        {/* Segmented */}
        <div style={{ display:'flex', background:'rgba(255,255,255,0.06)', borderRadius:8, padding:3 }}>
          {[
            ['Aleatória', true],
            ['Memorável', false],
            ['PIN', false],
          ].map(([l, on]) => (
            <button key={l} style={{
              padding:'6px 14px', borderRadius:6,
              background: on ? '#fff' : 'transparent',
              color: on ? '#16161a' : 'rgba(255,255,255,0.7)',
              border:'none', fontSize:12, fontWeight: on ? 600 : 500,
            }}>{l}</button>
          ))}
        </div>
        <div style={{ width:1, height:20, background:'rgba(255,255,255,0.12)' }}/>
        {/* Length stepper */}
        <div style={{ display:'flex', alignItems:'center', gap:8, padding:'0 8px', fontSize:12 }}>
          <span style={{ color:'rgba(255,255,255,0.6)' }}>Tamanho</span>
          <button style={{ width:22, height:22, borderRadius:6, background:'rgba(255,255,255,0.08)', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', border:'none' }}><Icons.Minus size={11}/></button>
          <span className="mono" style={{ minWidth:24, textAlign:'center', fontWeight:600 }}>16</span>
          <button style={{ width:22, height:22, borderRadius:6, background:'rgba(255,255,255,0.08)', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', border:'none' }}><Icons.Plus size={11}/></button>
        </div>
        <div style={{ width:1, height:20, background:'rgba(255,255,255,0.12)' }}/>
        {/* Toggles */}
        <div style={{ display:'flex', gap:4 }}>
          {[
            ['Aa', true],
            ['ab', true],
            ['12', true],
            ['#$', true],
          ].map(([l, on]) => (
            <button key={l} style={{
              width:30, height:28, borderRadius:6,
              background: on ? 'oklch(0.55 0.18 252)' : 'rgba(255,255,255,0.06)',
              color: on ? '#fff' : 'rgba(255,255,255,0.6)',
              fontSize:11, fontWeight:700, border:'none',
              fontFamily:'var(--mono)',
            }}>{l}</button>
          ))}
        </div>
        <div style={{ flex:1 }}/>
        <span style={{ display:'flex', alignItems:'center', gap:6, padding:'4px 10px', borderRadius:999, background:'rgba(255,255,255,0.06)', fontSize:11.5 }}>
          <span style={{ width:6, height:6, borderRadius:'50%', background:'#7adfa1' }}/>
          <span>Forte · 78 bits</span>
        </span>
        <button style={{ padding:'7px 10px', borderRadius:6, background:'rgba(255,255,255,0.08)', color:'#fff', border:'none', display:'flex', alignItems:'center', gap:6, fontSize:12 }}>
          <Icons.Refresh size={12}/>
        </button>
        <button style={{ padding:'7px 14px', borderRadius:6, background:'#fff', color:'#16161a', border:'none', display:'flex', alignItems:'center', gap:6, fontSize:12, fontWeight:600 }}>
          <Icons.Copy size={12}/> Copiar
        </button>
      </div>
      <div className="stage" style={{ background:'transparent', paddingTop:0 }}>
        <div className="titletag">Conceito 04 · Barra escura contrastando com o corpo claro</div>
        <Preview />
      </div>
    </div>
  );
}

// ============================================================
// V5 — Icon-only condensed with hover labels strip
// ============================================================
function TbV5() {
  const items = [
    { i: Icons.Plus, l:'Novo' },
    { i: Icons.Upload, l:'Abrir' },
    { i: Icons.Download, l:'Salvar' },
    { div: true },
    { i: Icons.Refresh, l:'Desfazer' },
    { i: Icons.Refresh, l:'Refazer', flip:true },
    { div: true },
    { i: Icons.Bolt, l:'Formatar', on:true },
    { i: Icons.Diff, l:'Comparar' },
    { i: Icons.Tree, l:'Árvore' },
    { i: Icons.Eye2, l:'Preview' },
    { div: true },
    { i: Icons.Search, l:'Buscar' },
    { i: Icons.Filter, l:'Filtrar' },
    { div: true },
    { i: Icons.Settings, l:'Ajustes' },
    { i: Icons.History, l:'Histórico' },
    { i: Icons.Copy, l:'Compartilhar' },
  ];
  return (
    <div className="tb">
      <TbStyles />
      <div style={{ padding:'10px 12px', display:'flex', alignItems:'center', gap:2, borderBottom:'1px solid var(--border)' }}>
        {items.map((it, i) => it.div ? (
          <div key={i} className="div"/>
        ) : (
          <button key={i} title={it.l} style={{
            width:34, height:34, borderRadius:8,
            background: it.on ? 'var(--accent-soft)' : 'transparent',
            color: it.on ? 'var(--accent)' : 'var(--text-2)',
            border:'none', display:'flex', alignItems:'center', justifyContent:'center',
          }}>
            <it.i size={15} style={{ transform: it.flip ? 'scaleX(-1)' : 'none' }}/>
          </button>
        ))}
        <div style={{ flex:1 }}/>
        {/* Search input compact */}
        <div style={{ display:'flex', alignItems:'center', gap:6, padding:'5px 10px', border:'1px solid var(--border)', borderRadius:8, background:'var(--surface)', width:220 }}>
          <Icons.Search size={12}/>
          <input placeholder="Buscar…" style={{ border:'none', outline:'none', background:'transparent', flex:1, fontSize:12 }}/>
          <span className="kbd">⌘K</span>
        </div>
        <div style={{ width:8 }}/>
        <button style={{ padding:'7px 14px', borderRadius:8, background:'var(--accent)', color:'#fff', border:'none', fontWeight:600, fontSize:12.5, display:'flex', alignItems:'center', gap:6 }}>
          <Icons.Check size={12}/> Aplicar
        </button>
      </div>
      {/* Hover hint strip */}
      <div style={{ padding:'6px 14px', display:'flex', alignItems:'center', gap:8, background:'var(--surface)', borderBottom:'1px solid var(--border)', fontSize:11 }}>
        <span style={{ color:'var(--text-3)' }}>Atalhos:</span>
        <span><span className="kbd">⌘N</span> novo</span>
        <span><span className="kbd">⌘O</span> abrir</span>
        <span><span className="kbd">⌘S</span> salvar</span>
        <span><span className="kbd">⌘Z</span> desfazer</span>
        <span><span className="kbd">⌘⏎</span> formatar</span>
        <div style={{ flex:1 }}/>
        <span style={{ color:'var(--text-3)' }}>Passe o mouse sobre um ícone para ver o nome</span>
      </div>
      <div className="stage">
        <div className="titletag">Conceito 05 · Apenas ícones, com atalhos visíveis abaixo</div>
        <Preview />
      </div>
    </div>
  );
}

// ============================================================
// V6 — Split: left (file/title), center (segmented modes), right (actions)
// ============================================================
function TbV6() {
  return (
    <div className="tb">
      <TbStyles />
      <div style={{ padding:'12px 20px', display:'grid', gridTemplateColumns:'1fr auto 1fr', alignItems:'center', gap:14, borderBottom:'1px solid var(--border)' }}>
        {/* Left */}
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <button className="btn-ghost btn-sm" style={{ padding:6 }}><Icons.Chevron size={12} style={{ transform:'rotate(180deg)' }}/></button>
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <Icons.Car size={14}/>
            <div>
              <div style={{ fontSize:13, fontWeight:600 }}>Volkswagen Golf 1.4 TSI</div>
              <div style={{ fontSize:11, color:'var(--text-3)' }}>2020 · cod. 005340-3</div>
            </div>
          </div>
          <span className="chip">FIPE</span>
        </div>

        {/* Center segmented */}
        <div style={{ display:'flex', alignItems:'center', gap:4, padding:4, background:'var(--surface)', borderRadius:10, border:'1px solid var(--border)' }}>
          {[
            ['Resumo', Icons.Eye2, true],
            ['Histórico', Icons.History, false],
            ['Comparar', Icons.ArrowLeftRight, false],
            ['Mercado', Icons.Hash, false],
          ].map(([l, IC, on], i) => (
            <button key={l} style={{
              display:'flex', alignItems:'center', gap:6,
              padding:'7px 14px', borderRadius:7,
              background: on ? '#fff' : 'transparent',
              color: on ? 'var(--text)' : 'var(--text-2)',
              border:'none', fontSize:12.5, fontWeight: on ? 600 : 500,
              boxShadow: on ? 'var(--shadow-sm)' : 'none',
            }}>
              <IC size={12}/> {l}
            </button>
          ))}
        </div>

        {/* Right */}
        <div style={{ display:'flex', alignItems:'center', gap:6, justifyContent:'flex-end' }}>
          <div style={{ display:'flex', alignItems:'center', gap:-8, marginRight:6 }}>
            {['AL','BT','CS'].map((s, i) => (
              <div key={s} style={{
                width:24, height:24, borderRadius:'50%',
                background:'var(--surface-2)', color:'var(--text-2)',
                display:'flex', alignItems:'center', justifyContent:'center',
                fontSize:10, fontWeight:600,
                border:'2px solid #fff',
                marginLeft: i ? -8 : 0,
              }}>{s}</div>
            ))}
            <div style={{ width:24, height:24, borderRadius:'50%', background:'#fff', color:'var(--text-3)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:10, fontWeight:600, border:'1px solid var(--border)', marginLeft:-8 }}>+2</div>
          </div>
          <button className="btn btn-sm"><Icons.Star size={12}/></button>
          <button className="btn btn-sm"><Icons.Download size={12}/></button>
          <button className="btn btn-sm"><Icons.Copy size={12}/></button>
          <button className="btn btn-primary btn-sm"><Icons.Maximize size={11}/> Compartilhar</button>
        </div>
      </div>
      <div className="stage">
        <div className="titletag">Conceito 06 · Esquerda-centro-direita com segmented control central</div>
        <Preview />
      </div>
    </div>
  );
}

// ============================================================
// V7 — Contextual / inline: action chips ride above selection
// ============================================================
function TbV7() {
  return (
    <div className="tb" style={{ background:'var(--surface)' }}>
      <TbStyles />
      <div style={{ flex:1, padding:'28px 28px', display:'flex', flexDirection:'column', gap:14, minHeight:0 }}>
        {/* Inline "document" preview */}
        <div style={{ background:'#fff', borderRadius:'var(--radius)', border:'1px solid var(--border)', padding:'28px 32px', flex:1, position:'relative', display:'flex', flexDirection:'column', gap:10 }}>
          <div style={{ fontSize:18, fontWeight:700, color:'var(--text)' }}>Termo de uso para usuários do produto</div>
          <div className="ln" style={{ width:'90%', height:8 }}/>
          {/* Highlighted span with floating toolbar */}
          <div style={{ position:'relative', display:'inline-block', width:'fit-content', maxWidth:'70%' }}>
            <div style={{ display:'inline-block', padding:'4px 6px', margin:'-4px -6px', background:'oklch(0.94 0.06 252 / 0.7)', borderRadius:4, border:'1px solid oklch(0.86 0.08 252)' }}>
              <span style={{ fontSize:13, color:'var(--text)' }}>Trecho selecionado — sublinhado abaixo para mostrar o popover contextual.</span>
            </div>
            {/* Floating toolbar */}
            <div style={{
              position:'absolute', top:-50, left:'50%', transform:'translateX(-50%)',
              display:'flex', alignItems:'center', gap:2,
              padding:6, background:'var(--text)', borderRadius:10,
              boxShadow:'0 12px 30px -8px rgba(15,15,18,0.35)',
              color:'#fff', whiteSpace:'nowrap',
            }}>
              {[
                { l:'B', bold:true },
                { l:'I', italic:true },
                { l:'U', underline:true },
              ].map((b, i) => (
                <button key={i} style={{
                  width:28, height:28, border:'none', borderRadius:6,
                  background: i===0 ? 'rgba(255,255,255,0.16)' : 'transparent',
                  color:'#fff', fontWeight: b.bold ? 700 : 500, fontStyle: b.italic ? 'italic' : 'normal', textDecoration: b.underline ? 'underline' : 'none',
                  fontSize:13,
                }}>{b.l}</button>
              ))}
              <div style={{ width:1, height:16, background:'rgba(255,255,255,0.16)', margin:'0 4px' }}/>
              <button style={{ width:28, height:28, borderRadius:6, background:'transparent', color:'#fff', border:'none', display:'flex', alignItems:'center', justifyContent:'center' }}>
                <Icons.Copy size={12}/>
              </button>
              <button style={{ width:28, height:28, borderRadius:6, background:'transparent', color:'#fff', border:'none', display:'flex', alignItems:'center', justifyContent:'center' }}>
                <Icons.Eye2 size={12}/>
              </button>
              <div style={{ width:1, height:16, background:'rgba(255,255,255,0.16)', margin:'0 4px' }}/>
              <button style={{ display:'flex', alignItems:'center', gap:6, padding:'0 10px', height:28, borderRadius:6, background:'oklch(0.55 0.18 252)', color:'#fff', border:'none', fontSize:12, fontWeight:600 }}>
                <Icons.Sparkle size={11}/> Reescrever
              </button>
              <button style={{ width:28, height:28, borderRadius:6, background:'transparent', color:'#fff', border:'none', display:'flex', alignItems:'center', justifyContent:'center' }}>
                <Icons.Chevron size={12}/>
              </button>
              {/* arrow */}
              <div style={{ position:'absolute', bottom:-6, left:'50%', transform:'translateX(-50%) rotate(45deg)', width:12, height:12, background:'var(--text)' }}/>
            </div>
          </div>
          <div className="ln"/>
          <div className="ln" style={{ width:'80%' }}/>
          <div className="ln" style={{ width:'70%' }}/>
        </div>
        <div className="titletag">Conceito 07 · Toolbar flutuante contextual sobre a seleção</div>
      </div>
    </div>
  );
}

// ============================================================
// V8 — Vertical sidebar toolbar (left rail), narrow
// ============================================================
function TbV8() {
  const items = [
    { i: Icons.Bolt, l:'Ações', on:true },
    { i: Icons.Diff, l:'Comparar' },
    { i: Icons.Json, l:'Formatar' },
    { i: Icons.Tree, l:'Árvore' },
    { i: Icons.Eye2, l:'Preview' },
    { i: Icons.Search, l:'Buscar' },
    { i: Icons.History, l:'Histórico' },
  ];
  return (
    <div className="tb" style={{ background:'#fff' }}>
      <TbStyles />
      <div style={{ flex:1, display:'grid', gridTemplateColumns:'72px 1fr', minHeight:0 }}>
        {/* Vertical bar */}
        <aside style={{ background:'var(--surface)', borderRight:'1px solid var(--border)', padding:'14px 0', display:'flex', flexDirection:'column', alignItems:'center', gap:4 }}>
          <div style={{ width:34, height:34, borderRadius:10, background:'var(--accent)', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', marginBottom:10 }}>
            <Icons.Lock size={15}/>
          </div>
          {items.map((it, i) => (
            <button key={i} title={it.l} style={{
              width:48, padding:'10px 0', borderRadius:8,
              background: it.on ? '#fff' : 'transparent',
              color: it.on ? 'var(--accent)' : 'var(--text-2)',
              border:'none',
              display:'flex', flexDirection:'column', alignItems:'center', gap:4,
              boxShadow: it.on ? 'var(--shadow-sm)' : 'none',
              position:'relative',
            }}>
              {it.on && <div style={{ position:'absolute', left:-12, top:'50%', transform:'translateY(-50%)', width:3, height:24, background:'var(--accent)', borderRadius:2 }}/>}
              <it.i size={15}/>
              <span style={{ fontSize:10, fontWeight: it.on ? 600 : 500 }}>{it.l}</span>
            </button>
          ))}
          <div style={{ flex:1 }}/>
          <button style={{ width:48, padding:'10px 0', borderRadius:8, background:'transparent', color:'var(--text-3)', border:'none', display:'flex', flexDirection:'column', alignItems:'center', gap:4 }}>
            <Icons.Settings size={15}/>
            <span style={{ fontSize:10, fontWeight:500 }}>Ajustes</span>
          </button>
        </aside>

        {/* Content with mini-toolbar */}
        <div style={{ display:'flex', flexDirection:'column', minHeight:0 }}>
          <div style={{ padding:'12px 20px', display:'flex', alignItems:'center', gap:10, borderBottom:'1px solid var(--border)' }}>
            <div style={{ fontSize:14, fontWeight:600 }}>Ações</div>
            <span className="chip">3 disponíveis</span>
            <div style={{ flex:1 }}/>
            <button className="btn btn-sm"><Icons.Refresh size={12}/></button>
            <button className="btn btn-sm"><Icons.Copy size={12}/></button>
            <button className="btn btn-primary btn-sm"><Icons.Bolt size={12}/> Executar</button>
          </div>
          <div className="stage">
            <div className="titletag">Conceito 08 · Rail vertical com ícones + rótulos</div>
            <Preview />
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// V9 — Tab navigation with animated underline indicator
// ============================================================
function TbV9() {
  const tabs = [
    { l:'Entrada', on:false },
    { l:'Saída', on:true },
    { l:'Diferenças', on:false },
    { l:'Histórico', on:false },
  ];
  return (
    <div className="tb">
      <TbStyles />
      <div style={{ padding:'0 20px', display:'flex', alignItems:'stretch', borderBottom:'1px solid var(--border)', background:'#fff', height:52 }}>
        {/* Logo mark */}
        <div style={{ display:'flex', alignItems:'center', paddingRight:16, marginRight:8, borderRight:'1px solid var(--border)' }}>
          <div style={{ width:26, height:26, borderRadius:8, background:'var(--accent)', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff' }}>
            <Icons.Bolt size={12}/>
          </div>
        </div>
        {/* Tabs with sliding indicator */}
        {tabs.map(t => (
          <button key={t.l} style={{
            padding:'0 18px', height:'100%',
            fontSize:13, fontWeight: t.on ? 600 : 500,
            color: t.on ? 'var(--accent)' : 'var(--text-2)',
            background:'transparent', border:'none',
            borderBottom: t.on ? '2px solid var(--accent)' : '2px solid transparent',
            marginBottom:-1, cursor:'pointer',
          }}>{t.l}</button>
        ))}
        <div style={{ flex:1 }}/>
        {/* Right: search + CTA */}
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          <div style={{ display:'flex', alignItems:'center', gap:6, padding:'5px 10px', border:'1px solid var(--border)', borderRadius:8, background:'var(--surface)', width:190 }}>
            <Icons.Search size={12} style={{ color:'var(--text-3)' }}/>
            <input placeholder="Buscar…" style={{ border:'none', outline:'none', background:'transparent', flex:1, fontSize:12 }}/>
          </div>
          <button style={{ padding:'7px 16px', borderRadius:8, background:'var(--accent)', color:'#fff', border:'none', fontWeight:600, fontSize:12.5, display:'flex', alignItems:'center', gap:6 }}>
            <Icons.Copy size={12}/> Compartilhar
          </button>
        </div>
      </div>
      <div className="stage">
        <div className="titletag">Conceito 09 · Abas com indicador inferior</div>
        <Preview />
      </div>
    </div>
  );
}

// ============================================================
// V10 — Breadcrumb + filter chips (two-row)
// ============================================================
function TbV10() {
  const crumbs = ['Ferramentas', 'Texto', 'Comparar arquivos'];
  return (
    <div className="tb">
      <TbStyles />
      {/* Row 1: breadcrumb + actions */}
      <div style={{ padding:'10px 20px', display:'flex', alignItems:'center', gap:6, borderBottom:'1px solid var(--border)', background:'#fff' }}>
        {crumbs.map((c, i) => (
          <div key={c} style={{ display:'flex', alignItems:'center', gap:6 }}>
            {i > 0 && <span style={{ color:'var(--text-4)', fontSize:12 }}>/</span>}
            <button style={{
              padding:'4px 8px', borderRadius:6,
              background: i === crumbs.length-1 ? 'var(--surface)' : 'transparent',
              color: i === crumbs.length-1 ? 'var(--text)' : 'var(--text-3)',
              fontWeight: i === crumbs.length-1 ? 600 : 400,
              fontSize:13, border:'none',
            }}>{c}</button>
          </div>
        ))}
        <div style={{ flex:1 }}/>
        <div className="group">
          <button><Icons.Filter size={13}/> Filtrar</button>
          <button className="on"><Icons.ArrowDown size={13}/> Ordem</button>
          <button><Icons.Eye2 size={13}/></button>
        </div>
        <div className="div"/>
        <button style={{ padding:'7px 16px', borderRadius:8, background:'var(--text)', color:'#fff', border:'none', fontWeight:600, fontSize:12.5, display:'flex', alignItems:'center', gap:6 }}>
          <Icons.Download size={12}/> Exportar
        </button>
      </div>
      {/* Row 2: active filter chips */}
      <div style={{ padding:'8px 20px', display:'flex', alignItems:'center', gap:8, background:'var(--surface)', borderBottom:'1px solid var(--border)' }}>
        <span style={{ fontSize:11, color:'var(--text-3)' }}>Filtros:</span>
        {[{ l:'Tipo: JSON' }, { l:'Tamanho: >1 kb' }].map((chip) => (
          <span key={chip.l} style={{
            display:'inline-flex', alignItems:'center', gap:6,
            padding:'4px 10px', borderRadius:999,
            background:'var(--accent-soft)', color:'var(--accent)',
            fontSize:11.5, fontWeight:500,
          }}>
            {chip.l} <Icons.Minus size={9}/>
          </span>
        ))}
        <span style={{
          display:'inline-flex', alignItems:'center', gap:6,
          padding:'4px 10px', borderRadius:999,
          border:'1px dashed var(--border)', color:'var(--text-3)',
          fontSize:11.5, fontWeight:500,
        }}>
          <Icons.Plus size={9}/> Adicionar filtro
        </span>
        <div style={{ flex:1 }}/>
        <span style={{ fontSize:11, color:'var(--text-4)' }}>3 resultados</span>
      </div>
      <div className="stage" style={{ paddingTop:10 }}>
        <div className="titletag">Conceito 10 · Breadcrumb + chips de filtro ativos</div>
        <Preview />
      </div>
    </div>
  );
}

// ============================================================
// V11 — Frosted glass (backdrop-filter)
// ============================================================
function TbV11() {
  return (
    <div className="tb" style={{ position:'relative', overflow:'hidden', background:'transparent' }}>
      <TbStyles />
      {/* Colourful background that shows through the blur */}
      <div style={{
        position:'absolute', inset:0,
        background:'linear-gradient(135deg, oklch(0.94 0.05 260) 0%, oklch(0.90 0.06 180) 45%, oklch(0.96 0.04 60) 100%)',
        zIndex:0,
      }}/>
      {/* Frosted toolbar */}
      <div style={{
        position:'relative', zIndex:1,
        padding:'0 20px', height:56, display:'flex', alignItems:'center', gap:10,
        background:'rgba(255,255,255,0.72)',
        backdropFilter:'blur(20px) saturate(180%)',
        WebkitBackdropFilter:'blur(20px) saturate(180%)',
        borderBottom:'1px solid rgba(255,255,255,0.5)',
        boxShadow:'0 1px 0 rgba(0,0,0,0.06)',
      }}>
        <div style={{ display:'flex', alignItems:'center', gap:8, marginRight:8 }}>
          <div style={{ width:26, height:26, borderRadius:8, background:'var(--accent)', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center' }}>
            <Icons.Bolt size={12}/>
          </div>
          <span style={{ fontWeight:700, fontSize:14 }}>Workbench</span>
        </div>
        <div style={{ width:1, height:20, background:'rgba(0,0,0,0.1)' }}/>
        <div className="group">
          <button className="on"><Icons.Diff size={13}/> Diff</button>
          <button><Icons.Json size={13}/> JSON</button>
          <button><Icons.Eye2 size={13}/> Preview</button>
        </div>
        <div style={{ flex:1 }}/>
        <div className="group">
          <button><Icons.Settings size={14}/></button>
          <button><Icons.History size={13}/></button>
        </div>
        <button style={{ padding:'7px 16px', borderRadius:8, background:'var(--accent)', color:'#fff', border:'none', fontWeight:600, fontSize:12.5, display:'flex', alignItems:'center', gap:6 }}>
          <Icons.Check size={12}/> Salvar
        </button>
      </div>
      {/* Semi-transparent content */}
      <div className="stage" style={{ position:'relative', zIndex:1, background:'rgba(255,255,255,0.45)' }}>
        <div className="titletag">Conceito 11 · Vidro fosco (backdrop-filter blur)</div>
        <Preview />
      </div>
    </div>
  );
}

// ============================================================
// V12 — Wizard stepper (multi-step progress toolbar)
// ============================================================
function TbV12() {
  const steps = [
    { n:1, l:'Colar texto', done:true },
    { n:2, l:'Configurar', active:true },
    { n:3, l:'Resultado', done:false },
  ];
  return (
    <div className="tb">
      <TbStyles />
      <div style={{ padding:'14px 24px', display:'flex', alignItems:'center', borderBottom:'1px solid var(--border)', background:'#fff' }}>
        <button style={{ display:'flex', alignItems:'center', gap:6, padding:'7px 12px', borderRadius:8, border:'1px solid var(--border)', color:'var(--text-2)', fontSize:12.5, fontWeight:500 }}>
          <Icons.Chevron size={12} style={{ transform:'rotate(180deg)' }}/> Voltar
        </button>
        {/* Step indicators */}
        <div style={{ display:'flex', alignItems:'center', gap:0, flex:1, justifyContent:'center' }}>
          {steps.map((s, i) => (
            <div key={s.n} style={{ display:'flex', alignItems:'center' }}>
              {i > 0 && (
                <div style={{ width:56, height:2, background: steps[i-1].done ? 'var(--accent)' : 'var(--border)' }}/>
              )}
              <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                <div style={{
                  width:28, height:28, borderRadius:'50%',
                  background: s.done || s.active ? 'var(--accent)' : 'var(--surface)',
                  color: s.done || s.active ? '#fff' : 'var(--text-3)',
                  border:`2px solid ${s.done || s.active ? 'var(--accent)' : 'var(--border)'}`,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  fontSize:12, fontWeight:700,
                }}>
                  {s.done ? <Icons.Check size={12}/> : s.n}
                </div>
                <span style={{ fontSize:13, fontWeight: s.active ? 600 : 500, color: s.active ? 'var(--text)' : s.done ? 'var(--accent)' : 'var(--text-3)' }}>{s.l}</span>
              </div>
            </div>
          ))}
        </div>
        <button style={{ padding:'7px 18px', borderRadius:8, background:'var(--accent)', color:'#fff', border:'none', fontWeight:600, fontSize:12.5, display:'flex', alignItems:'center', gap:6 }}>
          Próximo <Icons.Chevron size={12}/>
        </button>
      </div>
      <div className="stage">
        <div className="titletag">Conceito 12 · Stepper de etapas com progress visual</div>
        <Preview />
      </div>
    </div>
  );
}

// ============================================================
// V13 — Command bar (Raycast-style, search as primary control)
// ============================================================
function TbV13() {
  const recent = ['Formatar JSON', 'Comparar diff', 'Gerar senha', 'Calcular dias úteis'];
  return (
    <div className="tb" style={{ background:'var(--surface)' }}>
      <TbStyles />
      <div style={{ padding:'14px 24px 12px', display:'flex', flexDirection:'column', gap:10, borderBottom:'1px solid var(--border)' }}>
        {/* Command search */}
        <div style={{ display:'flex', alignItems:'center', gap:10, padding:'10px 16px', background:'#fff', border:'1.5px solid var(--accent)', borderRadius:10, boxShadow:'0 0 0 3px var(--accent-soft)' }}>
          <Icons.Search size={15} style={{ color:'var(--accent)', flexShrink:0 }}/>
          <span style={{ fontSize:13.5, color:'var(--text)', flex:1 }}>Formatar e validar JSON</span>
          <div style={{ display:'flex', alignItems:'center', gap:6 }}>
            <span style={{ padding:'3px 8px', borderRadius:5, background:'var(--surface)', border:'1px solid var(--border)', color:'var(--text-3)', fontSize:11 }}>⌘K</span>
            <span style={{ padding:'3px 8px', borderRadius:5, background:'var(--surface)', border:'1px solid var(--border)', color:'var(--text-3)', fontSize:11 }}>esc</span>
          </div>
        </div>
        {/* Recent chips */}
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          <span style={{ fontSize:11, color:'var(--text-4)', whiteSpace:'nowrap' }}>Recentes:</span>
          {recent.map(r => (
            <button key={r} style={{
              padding:'4px 12px', borderRadius:999, border:'1px solid var(--border)',
              background:'#fff', color:'var(--text-2)', fontSize:11.5, fontWeight:500,
              display:'flex', alignItems:'center', gap:5,
            }}>
              <Icons.History size={10}/> {r}
            </button>
          ))}
        </div>
      </div>
      <div className="stage" style={{ background:'transparent' }}>
        <div className="titletag">Conceito 13 · Barra de comando estilo Raycast</div>
        <Preview />
      </div>
    </div>
  );
}

// ============================================================
// V14 — Bottom status bar (VS Code style)
// ============================================================
function TbV14() {
  return (
    <div className="tb" style={{ background:'#fff' }}>
      <TbStyles />
      {/* Content fills the top */}
      <div className="stage" style={{ paddingBottom:4 }}>
        <div className="titletag">Conceito 14 · Barra de status inferior (estilo VS Code)</div>
        <Preview />
      </div>
      {/* Status bar pinned at bottom */}
      <div style={{
        padding:'0 14px', height:26, display:'flex', alignItems:'center', gap:0,
        background:'var(--accent)', color:'#fff', fontSize:11.5, flexShrink:0,
      }}>
        {/* Mode badge */}
        <div style={{ display:'flex', alignItems:'center', gap:6, paddingRight:12, marginRight:4, borderRight:'1px solid rgba(255,255,255,0.25)' }}>
          <Icons.Bolt size={11}/>
          <span style={{ fontWeight:600 }}>JSON</span>
        </div>
        {/* Doc stats */}
        <div style={{ display:'flex', alignItems:'center', gap:14, padding:'0 10px', flex:1 }}>
          <span style={{ display:'flex', alignItems:'center', gap:4 }}><Icons.Check size={11}/>Válido</span>
          <span>11 chaves</span>
          <span>4 profundidade</span>
          <span>218 bytes</span>
        </div>
        {/* Right: cursor + shortcuts */}
        <div style={{ display:'flex', alignItems:'center', gap:14, paddingLeft:10, borderLeft:'1px solid rgba(255,255,255,0.25)' }}>
          <span>UTF-8</span>
          <span>Ln 12, Col 4</span>
          <span style={{ display:'flex', alignItems:'center', gap:4 }}>
            <span style={{ padding:'1px 5px', borderRadius:3, background:'rgba(255,255,255,0.2)', fontSize:10.5 }}>⌘F</span>Buscar
          </span>
          <span style={{ display:'flex', alignItems:'center', gap:4 }}>
            <span style={{ padding:'1px 5px', borderRadius:3, background:'rgba(255,255,255,0.2)', fontSize:10.5 }}>⌘⏎</span>Formatar
          </span>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { TbV1, TbV2, TbV3, TbV4, TbV5, TbV6, TbV7, TbV8, TbV9, TbV10, TbV11, TbV12, TbV13, TbV14 });
