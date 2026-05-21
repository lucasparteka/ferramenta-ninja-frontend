/* eslint-disable */
// 4 variations of an online raffle ("sorteio") tool. Light theme, Inter.

const PARTICIPANTS = [
  'Aurora Lemos','Bruno Tavares','Camila Saito','Diego Barros','Elena Vasques',
  'Felipe Nunes','Gabriela Reis','Henrique Pina','Isadora Quintas','João Castro',
  'Karina Ribeiro','Leonardo Vega','Marina Dutra','Nicolas Falcão','Olívia Marques',
  'Paulo Henriques','Quésia Lima','Ricardo Penha','Sofia Andrade','Thales Otero',
  'Ursula Bento','Vitor Galvão','Wesley Costa','Yasmin Brito','Zilda Camargo',
];

const HISTORY = [
  { date: '20 mai', time: '14:32', name: 'Aurora Lemos', tag: 'Sorteio mensal' },
  { date: '12 mai', time: '09:14', name: 'Bruno Tavares', tag: 'Live Friday' },
  { date: '04 mai', time: '17:50', name: 'Marina Dutra', tag: 'Newsletter' },
  { date: '29 abr', time: '11:08', name: 'Tiago Renó', tag: 'Reunião quinta' },
];

function RaffleStyles() {
  return (
    <style>{`
      .rf { font-family: var(--font); color: var(--text); background: var(--bg); }
      .rf .pane { background:#fff; border:1px solid var(--border); border-radius:var(--radius); }
      .rf .pane-h { display:flex; align-items:center; gap:10px; padding:10px 14px; border-bottom:1px solid var(--border); background: var(--surface); font-size:12px; color:var(--text-2); }
      .rf .pane-h .name { color:var(--text); font-weight:600; }
      .rf .person {
        display:flex; align-items:center; gap:8px; padding:7px 10px; border-radius:6px;
        font-size:12.5px; color:var(--text-2);
      }
      .rf .person:hover { background:var(--surface-2); }
      .rf .avatar {
        width:22px; height:22px; border-radius:50%;
        background:var(--surface-2); color:var(--text-2);
        display:flex; align-items:center; justify-content:center;
        font-size:10px; font-weight:600; flex:none; letter-spacing:0;
      }
      .rf .winner-name {
        font-family: var(--font);
        font-size:34px; font-weight:700; letter-spacing:-0.02em;
        color: var(--text);
      }
      .rf .big-num {
        font-family: 'Inter', sans-serif;
        font-variant-numeric: tabular-nums;
        font-weight: 700; letter-spacing:-0.04em;
      }
    `}</style>
  );
}

const initials = (s) => s.split(' ').map(w => w[0]).slice(0,2).join('').toUpperCase();

// ============================================================
// V1 — Three columns: participants · stage · history
// ============================================================
function SorteioV1() {
  return (
    <div className="rf" style={{ padding:24, height:'100%', display:'flex', flexDirection:'column', gap:14 }}>
      <RaffleStyles />
      <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between' }}>
        <div>
          <div style={{ fontSize:18, fontWeight:600, letterSpacing:'-0.01em' }}>Sorteio</div>
          <div style={{ fontSize:12.5, color:'var(--text-3)', marginTop:2 }}>Adicione participantes e sorteie um ou mais ganhadores.</div>
        </div>
        <div style={{ display:'flex', gap:8 }}>
          <button className="btn"><Icons.Upload size={13}/> Importar CSV</button>
          <button className="btn"><Icons.Download size={13}/> Exportar</button>
        </div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'320px 1fr 280px', gap:14, flex:1, minHeight:0 }}>
        {/* Participants */}
        <div className="pane" style={{ display:'flex', flexDirection:'column' }}>
          <div className="pane-h">
            <Icons.Users size={13}/>
            <span className="name">Participantes</span>
            <span className="chip">{PARTICIPANTS.length}</span>
            <div style={{ flex:1 }}/>
            <button className="btn-ghost btn-sm" style={{ color:'var(--text-3)' }}>Limpar</button>
          </div>
          <div style={{ padding:'10px 12px', borderBottom:'1px solid var(--border)' }}>
            <div style={{ display:'flex', alignItems:'center', gap:6, padding:'6px 8px', border:'1px solid var(--border)', borderRadius:6, background:'#fff' }}>
              <Icons.Plus size={12}/>
              <input placeholder="Adicionar nome e Enter" style={{ border:'none', outline:'none', flex:1, fontSize:12.5, background:'transparent' }}/>
            </div>
          </div>
          <div style={{ flex:1, overflow:'auto', padding:'8px 8px' }}>
            {PARTICIPANTS.slice(0, 14).map(n => (
              <div key={n} className="person">
                <div className="avatar">{initials(n)}</div>
                <span style={{ flex:1, color:'var(--text)' }}>{n}</span>
                <Icons.X size={12}/>
              </div>
            ))}
          </div>
        </div>

        {/* Stage */}
        <div className="pane" style={{ display:'flex', flexDirection:'column', alignItems:'stretch', position:'relative', overflow:'hidden' }}>
          <div className="pane-h">
            <span className="name">Sorteio atual</span>
            <span className="chip chip-accent">Sorteio mensal · mai/26</span>
            <div style={{ flex:1 }}/>
            <span style={{ color:'var(--text-3)' }}>1 vencedor</span>
          </div>
          <div style={{ flex:1, display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', gap:18, padding:'24px 40px', background:'radial-gradient(circle at 50% 35%, var(--accent-soft) 0%, transparent 60%)' }}>
            <div className="label">Ganhador</div>
            <div className="winner-name">Aurora Lemos</div>
            <div style={{ display:'flex', alignItems:'center', gap:10, fontSize:12, color:'var(--text-3)' }}>
              <div className="avatar" style={{ width:28, height:28, background:'var(--accent-soft)', color:'var(--accent)', fontSize:11 }}>AL</div>
              <span className="mono">#08 de 25</span>
              <span>·</span>
              <span>seed b3a91f</span>
            </div>
            <div style={{ display:'flex', gap:10, marginTop:10 }}>
              <button className="btn"><Icons.Shuffle size={13}/> Refazer</button>
              <button className="btn btn-primary" style={{ padding:'10px 20px', fontSize:13 }}>
                <Icons.Bolt size={13}/> Sortear novamente
              </button>
              <button className="btn"><Icons.Copy size={13}/></button>
            </div>
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:14, padding:'12px 18px', borderTop:'1px solid var(--border)', background:'var(--surface)', fontSize:12 }}>
            <div style={{ color:'var(--text-3)' }}>Configurações:</div>
            <button className="toggle on"><span className="dot"/>Sem repetidos</button>
            <button className="toggle"><span className="dot"/>Mostrar contagem</button>
            <div style={{ flex:1 }}/>
            <div style={{ color:'var(--text-3)' }}>Quantidade</div>
            <div style={{ display:'flex', alignItems:'center', gap:0, border:'1px solid var(--border-strong)', borderRadius:6, background:'#fff' }}>
              <button style={{ padding:'4px 8px', color:'var(--text-3)' }}><Icons.Minus size={11}/></button>
              <div style={{ minWidth:24, textAlign:'center', fontWeight:600 }}>1</div>
              <button style={{ padding:'4px 8px', color:'var(--text-3)' }}><Icons.Plus size={11}/></button>
            </div>
          </div>
        </div>

        {/* History */}
        <div className="pane" style={{ display:'flex', flexDirection:'column' }}>
          <div className="pane-h">
            <Icons.History size={13}/>
            <span className="name">Histórico</span>
            <div style={{ flex:1 }}/>
            <span style={{ color:'var(--text-3)' }}>{HISTORY.length}</span>
          </div>
          <div style={{ flex:1, overflow:'auto', padding:'4px' }}>
            {HISTORY.map((h, i) => (
              <div key={i} style={{ display:'flex', alignItems:'center', gap:10, padding:'10px 12px', borderRadius:8 }}>
                <div className="avatar" style={{ background: i===0 ? 'var(--accent-soft)' : 'var(--surface-2)', color: i===0 ? 'var(--accent)' : 'var(--text-2)' }}>{initials(h.name)}</div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:12.5, color:'var(--text)', fontWeight:500 }}>{h.name}</div>
                  <div style={{ fontSize:11, color:'var(--text-3)', marginTop:1 }}>{h.tag}</div>
                </div>
                <div style={{ fontSize:11, color:'var(--text-3)', textAlign:'right' }}>
                  <div>{h.date}</div>
                  <div style={{ color:'var(--text-4)' }}>{h.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// V2 — Mode tabs (lista/números/equipes), centered draw, chips below
// ============================================================
function SorteioV2() {
  return (
    <div className="rf" style={{ padding:24, height:'100%', display:'flex', flexDirection:'column', gap:14, background:'var(--surface)' }}>
      <RaffleStyles />
      {/* Mode selector */}
      <div style={{ display:'flex', alignItems:'center', gap:14 }}>
        <div style={{ display:'inline-flex', border:'1px solid var(--border)', borderRadius:'var(--radius)', overflow:'hidden', background:'#fff' }}>
          {[
            ['Nomes', Icons.Users, true],
            ['Números', Icons.Hash, false],
            ['Equipes', Icons.Shuffle, false],
          ].map(([l, IC, on], i) => (
            <button key={l} style={{ display:'flex', alignItems:'center', gap:6, padding:'8px 14px', background: on ? 'var(--accent-soft)' : '#fff', color: on ? 'var(--accent)' : 'var(--text-2)', fontWeight: on ? 600 : 500, fontSize:13, borderLeft: i ? '1px solid var(--border)' : 'none' }}>
              <IC size={13}/> {l}
            </button>
          ))}
        </div>
        <div style={{ flex:1 }}/>
        <span className="chip"><Icons.Users size={11}/> {PARTICIPANTS.length} participantes</span>
        <button className="btn btn-sm"><Icons.Upload size={12}/></button>
        <button className="btn btn-sm"><Icons.Settings size={12}/></button>
      </div>

      {/* Stage card */}
      <div className="pane" style={{ flex:1, minHeight:0, display:'grid', gridTemplateRows:'1fr auto auto' }}>
        <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:18, padding:'30px 24px', position:'relative', overflow:'hidden' }}>
          {/* radial bg */}
          <div style={{ position:'absolute', inset:0, background:'radial-gradient(circle at 50% 50%, var(--accent-soft) 0%, transparent 55%)' }}/>
          <div style={{ position:'relative', display:'flex', flexDirection:'column', alignItems:'center', gap:12 }}>
            <div style={{ display:'flex', alignItems:'center', gap:6, color:'var(--text-3)', fontSize:12 }}>
              <Icons.Crown size={13}/> Ganhador
            </div>
            <div className="winner-name" style={{ fontSize:56 }}>Aurora Lemos</div>
            <div style={{ display:'flex', alignItems:'center', gap:10, fontSize:12, color:'var(--text-3)' }}>
              <span className="mono">#08</span>
              <span>·</span>
              <span>Sorteio realizado em 20 mai · 14:32</span>
              <span>·</span>
              <span className="mono">seed b3a91f</span>
            </div>
            <div style={{ display:'flex', gap:8, marginTop:14 }}>
              <button className="btn"><Icons.History size={13}/> Histórico</button>
              <button className="btn"><Icons.Copy size={13}/> Copiar</button>
              <button className="btn btn-primary" style={{ padding:'10px 22px', fontSize:13 }}>
                <Icons.Bolt size={13}/> Sortear novamente
              </button>
            </div>
          </div>
        </div>

        {/* Options strip */}
        <div style={{ display:'flex', alignItems:'center', gap:10, padding:'12px 18px', borderTop:'1px solid var(--border)', background:'var(--surface)' }}>
          <span className="label">Regras</span>
          <button className="toggle on"><span className="dot"/>Sem repetir</button>
          <button className="toggle on"><span className="dot"/>Embaralhar</button>
          <button className="toggle"><span className="dot"/>Animação</button>
          <button className="toggle"><span className="dot"/>Som</button>
          <div className="divider divider-v" style={{ height:18 }}/>
          <span className="label">Qtd</span>
          <div style={{ display:'flex', gap:4 }}>
            {[1,2,3,5,10].map((n, i) => (
              <button key={n} style={{ padding:'4px 10px', borderRadius:6, border:'1px solid var(--border-strong)', background: i===0 ? 'var(--accent)' : '#fff', color: i===0 ? '#fff' : 'var(--text-2)', fontWeight:500, fontSize:12 }}>{n}</button>
            ))}
          </div>
          <div style={{ flex:1 }}/>
        </div>

        {/* Participants chip wall */}
        <div style={{ borderTop:'1px solid var(--border)', padding:'14px 18px', background:'#fff' }}>
          <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:10 }}>
            <span className="label">Participantes</span>
            <div style={{ flex:1 }}/>
            <div style={{ display:'flex', alignItems:'center', gap:6, padding:'4px 8px', border:'1px solid var(--border)', borderRadius:6, background:'var(--surface)' }}>
              <Icons.Search size={11}/>
              <input placeholder="Buscar…" style={{ border:'none', outline:'none', fontSize:11.5, background:'transparent', width:140 }}/>
            </div>
            <button className="btn btn-sm"><Icons.Plus size={12}/> Adicionar</button>
          </div>
          <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
            {PARTICIPANTS.map((n, i) => (
              <div key={n} style={{
                display:'flex', alignItems:'center', gap:6,
                padding:'5px 10px 5px 5px', borderRadius:999,
                background: i===7 ? 'var(--accent-soft)' : 'var(--surface-2)',
                color: i===7 ? 'var(--accent)' : 'var(--text-2)',
                fontSize:12, fontWeight: i===7 ? 600 : 500,
                border: i===7 ? '1px solid var(--accent-border)' : '1px solid transparent',
              }}>
                <div className="avatar" style={{ width:18, height:18, fontSize:9, background:'#fff' }}>{initials(n)}</div>
                {n}
                {i===7 && <Icons.Crown size={11}/>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// V3 — Number range mode: from-to large inputs, results below
// ============================================================
function SorteioV3() {
  const drawn = [42, 7, 18, 91, 33];
  return (
    <div className="rf" style={{ padding:24, height:'100%', display:'flex', flexDirection:'column', gap:14 }}>
      <RaffleStyles />
      <div style={{ display:'flex', alignItems:'baseline', gap:10 }}>
        <div style={{ fontSize:18, fontWeight:600, letterSpacing:'-0.01em' }}>Sorteio de números</div>
        <span className="chip">intervalo aleatório</span>
      </div>

      {/* Range inputs */}
      <div className="pane" style={{ padding:'20px 24px', display:'grid', gridTemplateColumns:'1fr auto 1fr auto 1fr', gap:24, alignItems:'center' }}>
        <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
          <div className="label">De</div>
          <div className="big-num" style={{ fontSize:64, color:'var(--text)' }}>1</div>
          <div style={{ fontSize:11.5, color:'var(--text-3)' }}>número inicial (inclusivo)</div>
        </div>
        <div style={{ height:80, width:1, background:'var(--border)' }}/>
        <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
          <div className="label">Até</div>
          <div className="big-num" style={{ fontSize:64, color:'var(--text)' }}>100</div>
          <div style={{ fontSize:11.5, color:'var(--text-3)' }}>número final (inclusivo)</div>
        </div>
        <div style={{ height:80, width:1, background:'var(--border)' }}/>
        <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
          <div className="label">Quantos</div>
          <div className="big-num" style={{ fontSize:64, color:'var(--accent)' }}>5</div>
          <div style={{ fontSize:11.5, color:'var(--text-3)' }}>números a sortear</div>
        </div>
      </div>

      {/* Options & action */}
      <div style={{ display:'flex', alignItems:'center', gap:10, padding:'12px 16px', background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--radius)' }}>
        <span className="label">Opções</span>
        <button className="toggle on"><span className="dot"/>Sem repetidos</button>
        <button className="toggle"><span className="dot"/>Ordem crescente</button>
        <button className="toggle"><span className="dot"/>Apenas pares</button>
        <button className="toggle"><span className="dot"/>Apenas ímpares</button>
        <div className="divider divider-v" style={{ height:18 }}/>
        <span className="label">Seed</span>
        <input defaultValue="b3a91f" className="mono" style={{ border:'1px solid var(--border-strong)', borderRadius:6, padding:'5px 8px', fontSize:12, background:'#fff', width:90 }}/>
        <div style={{ flex:1 }}/>
        <button className="btn"><Icons.Shuffle size={12}/></button>
        <button className="btn btn-primary" style={{ padding:'8px 18px' }}><Icons.Bolt size={13}/> Sortear</button>
      </div>

      {/* Results */}
      <div className="pane" style={{ flex:1, minHeight:0, display:'flex', flexDirection:'column' }}>
        <div className="pane-h">
          <span className="name">Resultado</span>
          <span className="chip chip-accent">5 números</span>
          <div style={{ flex:1 }}/>
          <span style={{ color:'var(--text-3)' }}>20 mai 14:32 · seed b3a91f</span>
          <button className="btn btn-sm"><Icons.Copy size={12}/> Copiar</button>
        </div>
        <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', gap:18, padding:'30px 20px', background:'radial-gradient(circle at 50% 50%, var(--accent-soft) 0%, transparent 60%)' }}>
          {drawn.map((d, i) => (
            <div key={i} style={{
              width:96, height:96, borderRadius:'50%',
              background:'#fff',
              border:'1px solid var(--border)',
              boxShadow:'var(--shadow)',
              display:'flex', alignItems:'center', justifyContent:'center',
              position:'relative',
            }}>
              <div className="big-num" style={{ fontSize:36, color: i===0 ? 'var(--accent)' : 'var(--text)' }}>{d}</div>
              <div style={{ position:'absolute', top:-8, left:-8, width:22, height:22, borderRadius:'50%', background:'var(--surface)', border:'1px solid var(--border)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:10, color:'var(--text-3)', fontWeight:600 }}>
                {i+1}
              </div>
            </div>
          ))}
        </div>
        <div style={{ borderTop:'1px solid var(--border)', padding:'10px 14px', background:'var(--surface)', display:'flex', gap:14, fontSize:11.5, color:'var(--text-3)' }}>
          <span>Espaço amostral: 100</span>
          <span>·</span>
          <span>Probabilidade individual: 1/100</span>
          <span>·</span>
          <span>Distribuição uniforme</span>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// V4 — Bento dashboard: stats top + draw card + participant grid + history
// ============================================================
function SorteioV4() {
  const stats = [
    { l: 'Participantes', v: '25', sub: '+3 esta semana' },
    { l: 'Sorteios', v: '14', sub: 'desde mar/26' },
    { l: 'Repetidos', v: '0', sub: 'modo sem repetir' },
    { l: 'Próx. sorteio', v: '27 mai', sub: 'sexta · 18h' },
  ];
  return (
    <div className="rf" style={{ padding:24, height:'100%', display:'grid', gridTemplateRows:'auto 1fr', gap:14, background:'var(--surface)' }}>
      <RaffleStyles />
      {/* Top stats bento */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:12 }}>
        {stats.map((s, i) => (
          <div key={s.l} className="pane" style={{ padding:'14px 16px', display:'flex', flexDirection:'column', gap:4 }}>
            <div className="label">{s.l}</div>
            <div className="big-num" style={{ fontSize:26, color: i===0 ? 'var(--accent)' : 'var(--text)' }}>{s.v}</div>
            <div style={{ fontSize:11, color:'var(--text-3)' }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Main grid */}
      <div style={{ display:'grid', gridTemplateColumns:'1.3fr 1fr', gap:12, minHeight:0 }}>
        {/* Big draw card */}
        <div className="pane" style={{ display:'flex', flexDirection:'column', overflow:'hidden' }}>
          <div className="pane-h">
            <Icons.Dice size={13}/>
            <span className="name">Sorteio rápido</span>
            <span className="chip chip-accent">25 participantes</span>
            <div style={{ flex:1 }}/>
            <button className="btn-ghost btn-sm" style={{ color:'var(--text-3)' }}>Configurar</button>
          </div>
          <div style={{ flex:1, display:'grid', gridTemplateColumns:'1.2fr 1fr', gap:0, minHeight:0 }}>
            {/* Stage */}
            <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:14, padding:'24px 28px', background:'radial-gradient(circle at 50% 40%, var(--accent-soft) 0%, transparent 65%)', borderRight:'1px solid var(--border)' }}>
              <div className="label">Ganhador</div>
              <div className="winner-name" style={{ fontSize:36, textAlign:'center', textWrap:'balance' }}>Aurora Lemos</div>
              <div style={{ display:'flex', gap:6, alignItems:'center', fontSize:11.5, color:'var(--text-3)' }}>
                <span className="mono">#08 · 20 mai 14:32</span>
              </div>
              <button className="btn btn-primary" style={{ padding:'10px 22px', fontSize:13, marginTop:8 }}>
                <Icons.Bolt size={13}/> Sortear de novo
              </button>
            </div>
            {/* Configuration */}
            <div style={{ padding:'18px 18px', display:'flex', flexDirection:'column', gap:14 }}>
              <div>
                <div className="label" style={{ marginBottom:6 }}>Quantidade</div>
                <div style={{ display:'flex', gap:4 }}>
                  {[1,2,3,5].map((n, i) => (
                    <button key={n} style={{ flex:1, padding:'8px 0', borderRadius:6, border:'1px solid var(--border-strong)', background: i===0 ? 'var(--accent)' : '#fff', color: i===0 ? '#fff' : 'var(--text-2)', fontWeight:600 }}>{n}</button>
                  ))}
                </div>
              </div>
              <div>
                <div className="label" style={{ marginBottom:6 }}>Regras</div>
                <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
                  {[
                    ['Sem repetir entre sorteios', true],
                    ['Embaralhar antes', true],
                    ['Mostrar contagem regressiva', false],
                    ['Notificar ganhador por email', false],
                  ].map(([l, on]) => (
                    <label key={l} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', fontSize:12.5, color:'var(--text-2)', padding:'6px 8px', borderRadius:6, background:'var(--surface)' }}>
                      {l}
                      <span style={{ width:28, height:16, borderRadius:999, background: on ? 'var(--accent)' : 'var(--border-strong)', position:'relative' }}>
                        <span style={{ position:'absolute', top:2, left: on ? 14 : 2, width:12, height:12, borderRadius:'50%', background:'#fff' }}/>
                      </span>
                    </label>
                  ))}
                </div>
              </div>
              <div style={{ flex:1 }}/>
              <div style={{ display:'flex', gap:6 }}>
                <button className="btn btn-sm" style={{ flex:1, justifyContent:'center' }}><Icons.Upload size={12}/> Importar</button>
                <button className="btn btn-sm" style={{ flex:1, justifyContent:'center' }}><Icons.Download size={12}/> Exportar</button>
              </div>
            </div>
          </div>
        </div>

        {/* History */}
        <div className="pane" style={{ display:'flex', flexDirection:'column' }}>
          <div className="pane-h">
            <Icons.History size={13}/>
            <span className="name">Últimos sorteios</span>
            <div style={{ flex:1 }}/>
            <button className="btn-ghost btn-sm" style={{ color:'var(--text-3)' }}>Ver todos</button>
          </div>
          <div style={{ flex:1, overflow:'auto' }}>
            {HISTORY.concat(HISTORY).slice(0, 6).map((h, i) => (
              <div key={i} style={{ display:'grid', gridTemplateColumns:'auto 1fr auto', gap:12, alignItems:'center', padding:'12px 14px', borderBottom: i<5 ? '1px solid var(--border)' : 'none' }}>
                <div className="avatar" style={{ width:32, height:32, fontSize:11, background: i===0 ? 'var(--accent-soft)' : 'var(--surface-2)', color: i===0 ? 'var(--accent)' : 'var(--text-2)' }}>{initials(h.name)}</div>
                <div style={{ minWidth:0 }}>
                  <div style={{ fontSize:13, fontWeight:500 }}>{h.name}</div>
                  <div style={{ fontSize:11.5, color:'var(--text-3)' }}>{h.tag}</div>
                </div>
                <div style={{ fontSize:11, color:'var(--text-3)', textAlign:'right' }}>
                  <div className="mono">{h.date}</div>
                  <div style={{ color:'var(--text-4)' }}>{h.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { SorteioV1, SorteioV2, SorteioV3, SorteioV4 });
