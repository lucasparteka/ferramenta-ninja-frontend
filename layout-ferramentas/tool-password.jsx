/* eslint-disable */
// 4 variations of a password generator. Light theme, Inter.

const PW = "h7@Kp9-Rm2$Lq4!";
const PW_LONG = "K2#fM9-x8@Tq4!Hp7$Lr6&Bn3*";
const PW_PHRASE = "azul-trovão-livro-72";

function PwStyles() {
  return (
    <style>{`
      .pw { font-family: var(--font); color: var(--text); background: var(--bg); }
      .pw .pane { background:#fff; border:1px solid var(--border); border-radius:var(--radius); }
      .pw .pwd { font-family: var(--mono); font-variant-ligatures: none; letter-spacing: 0.02em; }
      .pw .pwd .c-letter { color: var(--text); }
      .pw .pwd .c-num { color: oklch(0.55 0.18 25); }
      .pw .pwd .c-sym { color: oklch(0.50 0.18 290); }
      .pw .strength {
        height:6px; border-radius:999px; background:var(--surface-2); overflow:hidden;
      }
      .pw .strength > div { height:100%; border-radius:999px; }
      .pw .seg { display:flex; gap:4px; }
      .pw .seg span { flex:1; height:5px; border-radius:2px; background:var(--surface-2); }
      .pw .seg span.on { background: var(--accent); }
      .pw .slider { position:relative; height:30px; }
      .pw .slider .track { position:absolute; top:50%; left:0; right:0; transform:translateY(-50%); height:4px; background:var(--surface-2); border-radius:999px; }
      .pw .slider .fill { position:absolute; top:50%; transform:translateY(-50%); height:4px; background:var(--accent); border-radius:999px; }
      .pw .slider .thumb { position:absolute; top:50%; transform:translate(-50%, -50%); width:18px; height:18px; border-radius:50%; background:#fff; border:1px solid var(--border-strong); box-shadow:var(--shadow-sm); }
    `}</style>
  );
}

// Color-coded password renderer
function ColoredPassword({ text, size = 32 }) {
  return (
    <span className="pwd" style={{ fontSize: size, fontWeight: 600, lineHeight: 1.1 }}>
      {text.split('').map((ch, i) => {
        const cls = /[0-9]/.test(ch) ? 'c-num' : /[A-Za-zÀ-ÿ-]/.test(ch) ? 'c-letter' : 'c-sym';
        return <span key={i} className={cls}>{ch}</span>;
      })}
    </span>
  );
}

// ============================================================
// V1 — Hero password card, options grid below
// ============================================================
function PwV1() {
  return (
    <div className="pw" style={{ padding:24, height:'100%', display:'flex', flexDirection:'column', gap:14 }}>
      <PwStyles />
      <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between' }}>
        <div>
          <div style={{ fontSize:18, fontWeight:600, letterSpacing:'-0.01em' }}>Gerador de senha</div>
          <div style={{ fontSize:12.5, color:'var(--text-3)', marginTop:2 }}>Senhas fortes geradas localmente no seu navegador.</div>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          <span className="chip"><span style={{ width:6, height:6, borderRadius:'50%', background:'var(--add)' }}/>Offline · sem servidor</span>
        </div>
      </div>

      {/* Hero password */}
      <div className="pane" style={{ padding:'28px 32px', display:'flex', alignItems:'center', gap:18 }}>
        <Icons.Lock size={20} />
        <ColoredPassword text={PW} size={36} />
        <div style={{ flex:1 }}/>
        <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:4 }}>
          <div className="seg" style={{ width:120 }}>
            <span className="on"/><span className="on"/><span className="on"/><span className="on"/><span/>
          </div>
          <div style={{ fontSize:11.5, color:'var(--add)', fontWeight:600 }}>Forte · 78 bits</div>
        </div>
        <div className="divider divider-v" style={{ height:32 }}/>
        <button className="btn"><Icons.Refresh size={13}/></button>
        <button className="btn btn-primary"><Icons.Copy size={13}/> Copiar</button>
      </div>

      {/* Options grid */}
      <div style={{ display:'grid', gridTemplateColumns:'1.4fr 1fr 1fr', gap:14, flex:1, minHeight:0 }}>
        {/* Length */}
        <div className="pane" style={{ padding:'18px 20px', display:'flex', flexDirection:'column', gap:14 }}>
          <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between' }}>
            <div className="label">Comprimento</div>
            <div style={{ fontSize:28, fontWeight:700, letterSpacing:'-0.02em', color:'var(--accent)' }}>16</div>
          </div>
          <div className="slider">
            <div className="track"/>
            <div className="fill" style={{ left:0, width:'33%' }}/>
            <div className="thumb" style={{ left:'33%' }}/>
          </div>
          <div style={{ display:'flex', justifyContent:'space-between', fontSize:11, color:'var(--text-4)' }}>
            <span>8</span><span>16</span><span>32</span><span>48</span>
          </div>
          <div style={{ display:'flex', gap:6, marginTop:4 }}>
            {[12, 16, 20, 24, 32].map((n, i) => (
              <button key={n} style={{ flex:1, padding:'6px 0', borderRadius:6, border:'1px solid var(--border-strong)', background: i===1 ? 'var(--accent-soft)' : '#fff', color: i===1 ? 'var(--accent)' : 'var(--text-2)', fontSize:12, fontWeight: i===1 ? 600 : 500 }}>{n}</button>
            ))}
          </div>
        </div>

        {/* Char types */}
        <div className="pane" style={{ padding:'18px 20px', display:'flex', flexDirection:'column', gap:10 }}>
          <div className="label">Caracteres</div>
          {[
            ['Maiúsculas', 'A–Z', true],
            ['Minúsculas', 'a–z', true],
            ['Números', '0–9', true],
            ['Símbolos', '!@#$%', true],
            ['Ambíguos', 'O, 0, l, 1', false],
          ].map(([l, ex, on]) => (
            <label key={l} style={{ display:'flex', alignItems:'center', gap:10, padding:'4px 0' }}>
              <span style={{ width:14, height:14, borderRadius:4, border:'1px solid var(--border-strong)', background: on ? 'var(--accent)' : '#fff', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff' }}>
                {on && <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l4 4 10-10"/></svg>}
              </span>
              <span style={{ fontSize:12.5, color:'var(--text)' }}>{l}</span>
              <span className="mono" style={{ fontSize:11, color:'var(--text-3)' }}>{ex}</span>
            </label>
          ))}
        </div>

        {/* Strength + history */}
        <div className="pane" style={{ padding:'18px 20px', display:'flex', flexDirection:'column', gap:12 }}>
          <div className="label">Análise</div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
            <div>
              <div style={{ fontSize:11, color:'var(--text-3)' }}>Entropia</div>
              <div style={{ fontSize:22, fontWeight:700, color:'var(--text)' }}>78<span style={{ fontSize:13, color:'var(--text-3)', fontWeight:500 }}> bits</span></div>
            </div>
            <div>
              <div style={{ fontSize:11, color:'var(--text-3)' }}>Tempo p/ quebrar</div>
              <div style={{ fontSize:15, fontWeight:700, color:'var(--add)', marginTop:4 }}>34 mil anos</div>
            </div>
          </div>
          <div className="divider divider-h"/>
          <div className="label">Recentes</div>
          {[PW, 'Pn4#wQ8-Tr5@Lk', 'X9!cM6$Vh3-Zb'].map((p, i) => (
            <div key={i} style={{ display:'flex', alignItems:'center', gap:8, padding:'4px 0' }}>
              <span className="mono" style={{ fontSize:11.5, color:'var(--text-2)', flex:1, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{p}</span>
              <Icons.Copy size={12}/>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// V2 — Left controls / right hero (split vertical)
// ============================================================
function PwV2() {
  return (
    <div className="pw" style={{ height:'100%', display:'grid', gridTemplateColumns:'360px 1fr', background:'var(--surface)' }}>
      <PwStyles />
      {/* Left controls */}
      <aside style={{ background:'#fff', borderRight:'1px solid var(--border)', padding:'22px 22px', display:'flex', flexDirection:'column', gap:22 }}>
        <div>
          <div style={{ display:'flex', alignItems:'center', gap:8, fontWeight:600, fontSize:14 }}>
            <Icons.Lock size={15}/> Gerador
          </div>
          <div style={{ fontSize:11.5, color:'var(--text-3)', marginTop:4 }}>Configure os parâmetros</div>
        </div>

        {/* Mode tabs */}
        <div>
          <div className="label" style={{ marginBottom:8 }}>Tipo</div>
          <div style={{ display:'flex', border:'1px solid var(--border)', borderRadius:8, overflow:'hidden', background:'var(--surface)' }}>
            {[
              ['Aleatória', true],
              ['Memorável', false],
              ['PIN', false],
            ].map(([l, on], i) => (
              <button key={l} style={{ flex:1, padding:'8px 0', background: on ? '#fff' : 'transparent', color: on ? 'var(--accent)' : 'var(--text-2)', fontWeight: on ? 600 : 500, fontSize:12.5, borderLeft: i ? '1px solid var(--border)' : 'none' }}>{l}</button>
            ))}
          </div>
        </div>

        {/* Length big */}
        <div>
          <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between', marginBottom:6 }}>
            <div className="label">Comprimento</div>
            <div className="mono" style={{ fontSize:24, fontWeight:700, color:'var(--text)' }}>16</div>
          </div>
          <div className="slider">
            <div className="track"/>
            <div className="fill" style={{ left:0, width:'33%' }}/>
            <div className="thumb" style={{ left:'33%' }}/>
          </div>
          <div style={{ display:'flex', justifyContent:'space-between', fontSize:11, color:'var(--text-4)' }}>
            <span>8</span><span>48</span>
          </div>
        </div>

        {/* Toggle list */}
        <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
          <div className="label" style={{ marginBottom:2 }}>Composição</div>
          {[
            ['Maiúsculas', 'ABC', true],
            ['Minúsculas', 'abc', true],
            ['Números', '123', true],
            ['Símbolos', '!@#', true],
            ['Excluir ambíguos', 'O0Il', false],
            ['Sem repetir', '—', false],
          ].map(([l, ex, on]) => (
            <label key={l} style={{ display:'flex', alignItems:'center', gap:10, padding:'7px 10px', borderRadius:8, background: on ? 'var(--accent-soft)' : 'var(--surface)' }}>
              <span style={{ fontFamily:'var(--mono)', fontSize:10.5, color: on ? 'var(--accent)' : 'var(--text-3)', minWidth:26, fontWeight:600 }}>{ex}</span>
              <span style={{ fontSize:12.5, color: on ? 'var(--text)' : 'var(--text-2)', flex:1, fontWeight: on ? 500 : 400 }}>{l}</span>
              <span style={{ width:28, height:16, borderRadius:999, background: on ? 'var(--accent)' : 'var(--border-strong)', position:'relative' }}>
                <span style={{ position:'absolute', top:2, left: on ? 14 : 2, width:12, height:12, borderRadius:'50%', background:'#fff' }}/>
              </span>
            </label>
          ))}
        </div>

        <div style={{ flex:1 }}/>
        <button className="btn btn-primary" style={{ justifyContent:'center', padding:'10px 0' }}>
          <Icons.Refresh size={13}/> Gerar nova senha
        </button>
      </aside>

      {/* Right hero */}
      <main style={{ padding:32, display:'flex', flexDirection:'column', gap:18, position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', inset:0, background:'radial-gradient(circle at 50% 30%, var(--accent-soft) 0%, transparent 50%)', pointerEvents:'none' }}/>
        <div style={{ position:'relative', display:'flex', flexDirection:'column', gap:18, flex:1 }}>
          <div className="label">Sua nova senha</div>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'24px 28px', background:'#fff', border:'1px solid var(--border)', borderRadius:'var(--radius-lg)', boxShadow:'var(--shadow)' }}>
            <ColoredPassword text={PW_LONG} size={32}/>
            <div style={{ display:'flex', gap:8 }}>
              <button className="btn"><Icons.Eye2 size={13}/></button>
              <button className="btn"><Icons.Refresh size={13}/></button>
              <button className="btn btn-primary"><Icons.Copy size={13}/> Copiar</button>
            </div>
          </div>

          {/* Strength dashboard */}
          <div style={{ display:'grid', gridTemplateColumns:'1.2fr 1fr 1fr', gap:14 }}>
            <div className="pane" style={{ padding:'18px 20px' }}>
              <div className="label" style={{ marginBottom:8 }}>Força</div>
              <div style={{ fontSize:22, fontWeight:700, color:'var(--add)' }}>Excelente</div>
              <div className="seg" style={{ marginTop:10 }}>
                <span className="on"/><span className="on"/><span className="on"/><span className="on"/><span className="on"/>
              </div>
            </div>
            <div className="pane" style={{ padding:'18px 20px' }}>
              <div className="label" style={{ marginBottom:8 }}>Entropia</div>
              <div style={{ fontSize:22, fontWeight:700, color:'var(--text)' }}>134<span style={{ fontSize:13, color:'var(--text-3)', fontWeight:500 }}> bits</span></div>
              <div style={{ fontSize:11.5, color:'var(--text-3)', marginTop:6 }}>Pool: 94 caracteres</div>
            </div>
            <div className="pane" style={{ padding:'18px 20px' }}>
              <div className="label" style={{ marginBottom:8 }}>Quebra estimada</div>
              <div style={{ fontSize:22, fontWeight:700, color:'var(--text)' }}>3×10¹⁸ anos</div>
              <div style={{ fontSize:11.5, color:'var(--text-3)', marginTop:6 }}>1 bilhão de tentativas/s</div>
            </div>
          </div>

          {/* Tips */}
          <div className="pane" style={{ padding:'14px 18px', background:'var(--accent-soft)', borderColor:'var(--accent-border)' }}>
            <div style={{ display:'flex', alignItems:'flex-start', gap:10 }}>
              <Icons.Sparkle size={14} sw={2}/>
              <div style={{ fontSize:12.5, color:'var(--accent)', lineHeight:1.5 }}>
                Senhas geradas <b>não</b> trafegam pela rede. Use um gerenciador para armazenar — nunca reutilize entre serviços.
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// ============================================================
// V3 — Card stack: 3 password candidates side by side
// ============================================================
function PwV3() {
  const candidates = [
    { type: 'Forte aleatória', value: PW_LONG, bits: 134, len: 26, kind: 'mixed' },
    { type: 'Memorável', value: PW_PHRASE, bits: 58, len: 4, kind: 'phrase' },
    { type: 'PIN numérico', value: '4 8 2 7 9 1', bits: 20, len: 6, kind: 'pin' },
  ];
  return (
    <div className="pw" style={{ padding:24, height:'100%', display:'flex', flexDirection:'column', gap:14 }}>
      <PwStyles />
      <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between' }}>
        <div>
          <div style={{ fontSize:18, fontWeight:600, letterSpacing:'-0.01em' }}>Escolha sua senha</div>
          <div style={{ fontSize:12.5, color:'var(--text-3)', marginTop:2 }}>Três candidatos com perfis diferentes. Selecione, ajuste ou regenere.</div>
        </div>
        <div style={{ display:'flex', gap:8 }}>
          <button className="btn"><Icons.Refresh size={13}/> Gerar 3 novas</button>
          <button className="btn"><Icons.Settings size={13}/></button>
        </div>
      </div>

      {/* Quick options bar */}
      <div style={{ display:'flex', alignItems:'center', gap:14, padding:'10px 14px', background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--radius)' }}>
        <span className="label">Comprimento base</span>
        <div className="slider" style={{ flex:1, maxWidth:280 }}>
          <div className="track"/>
          <div className="fill" style={{ left:0, width:'45%' }}/>
          <div className="thumb" style={{ left:'45%' }}/>
        </div>
        <span className="mono" style={{ fontSize:13, fontWeight:600, minWidth:24 }}>20</span>
        <div className="divider divider-v" style={{ height:18 }}/>
        <button className="toggle on"><span className="dot"/>A–Z</button>
        <button className="toggle on"><span className="dot"/>a–z</button>
        <button className="toggle on"><span className="dot"/>0–9</button>
        <button className="toggle on"><span className="dot"/>Símbolos</button>
        <button className="toggle"><span className="dot"/>Excluir ambíguos</button>
        <div style={{ flex:1 }}/>
      </div>

      {/* Three cards */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:14, flex:1, minHeight:0 }}>
        {candidates.map((c, i) => {
          const isPicked = i === 0;
          return (
            <div key={i} className="pane" style={{
              padding:'22px 22px',
              display:'flex', flexDirection:'column', gap:14,
              border: isPicked ? '1.5px solid var(--accent)' : '1px solid var(--border)',
              boxShadow: isPicked ? '0 0 0 4px var(--accent-soft)' : 'none',
              position:'relative',
            }}>
              {isPicked && (
                <span className="chip chip-accent" style={{ position:'absolute', top:-10, left:18 }}>
                  <Icons.Check size={10}/> Selecionada
                </span>
              )}
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                <div className="label">{c.type}</div>
                <Icons.Refresh size={12}/>
              </div>
              <div style={{ display:'flex', alignItems:'center', minHeight:60, padding:'12px 0', borderTop:'1px dashed var(--border)', borderBottom:'1px dashed var(--border)' }}>
                {c.kind === 'phrase' ? (
                  <span className="pwd" style={{ fontSize:20, color:'var(--text)', fontWeight:600 }}>
                    {c.value.split('-').map((w, j) => (
                      <React.Fragment key={j}>
                        {j > 0 && <span style={{ color:'var(--text-4)' }}>-</span>}
                        <span style={{ color: /^\d+$/.test(w) ? 'oklch(0.55 0.18 25)' : 'var(--text)' }}>{w}</span>
                      </React.Fragment>
                    ))}
                  </span>
                ) : c.kind === 'pin' ? (
                  <span className="pwd" style={{ fontSize:32, fontWeight:700, color:'var(--text)', letterSpacing:'0.12em' }}>{c.value}</span>
                ) : (
                  <ColoredPassword text={c.value} size={20}/>
                )}
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8, fontSize:11.5 }}>
                <div>
                  <div style={{ color:'var(--text-3)' }}>Entropia</div>
                  <div style={{ fontWeight:600 }}>{c.bits} bits</div>
                </div>
                <div>
                  <div style={{ color:'var(--text-3)' }}>Tamanho</div>
                  <div style={{ fontWeight:600 }}>{c.kind === 'phrase' ? `${c.len} palavras` : `${c.len} chars`}</div>
                </div>
              </div>
              <div className="seg">
                {[1,2,3,4,5].map(n => <span key={n} className={n <= (c.bits >= 100 ? 5 : c.bits >= 50 ? 3 : 2) ? 'on' : ''}/>)}
              </div>
              <div style={{ flex:1 }}/>
              <div style={{ display:'flex', gap:6 }}>
                <button className="btn btn-sm" style={{ flex:1, justifyContent:'center' }}><Icons.Copy size={12}/> Copiar</button>
                {isPicked && <button className="btn btn-primary btn-sm" style={{ flex:1, justifyContent:'center' }}>Usar</button>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================
// V4 — Inline / minimal: big input + drawer of options
// ============================================================
function PwV4() {
  return (
    <div className="pw" style={{ padding:32, height:'100%', display:'flex', flexDirection:'column', gap:18, justifyContent:'center' }}>
      <PwStyles />
      {/* Centered hero */}
      <div style={{ maxWidth: 920, width:'100%', margin:'0 auto', display:'flex', flexDirection:'column', gap:18 }}>
        <div style={{ textAlign:'center' }}>
          <div style={{ fontSize:22, fontWeight:700, letterSpacing:'-0.02em' }}>Crie uma senha forte</div>
          <div style={{ fontSize:13, color:'var(--text-3)', marginTop:4 }}>Tudo acontece no seu navegador. Nada é enviado para nossos servidores.</div>
        </div>

        {/* Big input */}
        <div style={{ position:'relative' }}>
          <div style={{
            display:'flex', alignItems:'center', gap:14,
            padding:'24px 24px', background:'#fff',
            border:'1px solid var(--border)', borderRadius:16,
            boxShadow:'0 10px 30px -16px rgba(15,15,18,0.18)',
          }}>
            <div style={{ width:42, height:42, borderRadius:10, background:'var(--accent-soft)', color:'var(--accent)', display:'flex', alignItems:'center', justifyContent:'center' }}>
              <Icons.Lock size={18}/>
            </div>
            <div style={{ flex:1, overflow:'hidden' }}>
              <ColoredPassword text={PW_LONG} size={28}/>
              <div style={{ display:'flex', alignItems:'center', gap:10, marginTop:8 }}>
                <div className="strength" style={{ flex:1, maxWidth:240 }}>
                  <div style={{ width:'92%', background:'var(--add)' }}/>
                </div>
                <span style={{ fontSize:11.5, fontWeight:600, color:'var(--add)' }}>Excelente · 134 bits</span>
              </div>
            </div>
            <div style={{ display:'flex', gap:6 }}>
              <button className="btn"><Icons.Eye2 size={13}/></button>
              <button className="btn"><Icons.Refresh size={13}/></button>
              <button className="btn btn-primary"><Icons.Copy size={13}/> Copiar senha</button>
            </div>
          </div>
        </div>

        {/* Inline option chips */}
        <div style={{ display:'flex', flexWrap:'wrap', gap:8, alignItems:'center', justifyContent:'center' }}>
          <div style={{ display:'flex', alignItems:'center', gap:8, padding:'8px 14px', background:'#fff', border:'1px solid var(--border)', borderRadius:999 }}>
            <span style={{ fontSize:12, color:'var(--text-3)' }}>Comprimento</span>
            <div style={{ display:'flex', alignItems:'center', gap:8 }}>
              <button style={{ width:22, height:22, borderRadius:'50%', border:'1px solid var(--border-strong)', display:'flex', alignItems:'center', justifyContent:'center', background:'#fff' }}><Icons.Minus size={11}/></button>
              <span className="mono" style={{ fontSize:14, fontWeight:600, minWidth:24, textAlign:'center' }}>26</span>
              <button style={{ width:22, height:22, borderRadius:'50%', border:'1px solid var(--border-strong)', display:'flex', alignItems:'center', justifyContent:'center', background:'#fff' }}><Icons.Plus size={11}/></button>
            </div>
          </div>
          <button className="toggle on"><span className="dot"/>Maiúsculas</button>
          <button className="toggle on"><span className="dot"/>Minúsculas</button>
          <button className="toggle on"><span className="dot"/>Números</button>
          <button className="toggle on"><span className="dot"/>Símbolos</button>
          <button className="toggle"><span className="dot"/>Excluir ambíguos</button>
          <button className="toggle"><span className="dot"/>Memorável</button>
        </div>

        {/* Stats row */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:1, background:'var(--border)', border:'1px solid var(--border)', borderRadius:'var(--radius)', overflow:'hidden' }}>
          {[
            ['Caracteres', '26'],
            ['Entropia', '134 bits'],
            ['Variedade', '4 conjuntos'],
            ['Quebra (offline)', '3×10¹⁸ anos'],
          ].map(([l, v]) => (
            <div key={l} style={{ padding:'14px 16px', background:'#fff' }}>
              <div className="label" style={{ fontSize:10.5 }}>{l}</div>
              <div style={{ fontSize:16, fontWeight:700, color:'var(--text)', marginTop:4 }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { PwV1, PwV2, PwV3, PwV4 });
