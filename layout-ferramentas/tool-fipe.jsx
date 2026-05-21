/* eslint-disable */
// 4 variations of a FIPE table lookup. Light theme, Inter.

function FipeStyles() {
  return (
    <style>{`
      .fp { font-family: var(--font); color: var(--text); background: var(--bg); }
      .fp .pane { background:#fff; border:1px solid var(--border); border-radius:var(--radius); }
      .fp .big-num { font-variant-numeric: tabular-nums; font-weight: 700; letter-spacing:-0.04em; }
      .fp .select-pill {
        display:flex; align-items:center; gap:10px; padding:10px 14px;
        border:1px solid var(--border-strong); background:#fff; border-radius:8px;
      }
      .fp .step-num {
        width:22px; height:22px; border-radius:50%;
        background:var(--surface-2); color:var(--text-3);
        display:flex; align-items:center; justify-content:center;
        font-size:11px; font-weight:700; flex:none;
      }
      .fp .step-num.done { background: var(--add); color:#fff; }
      .fp .step-num.active { background: var(--accent); color:#fff; }
      /* car silhouette */
      .fp .car-svg { width:100%; height:100%; color:var(--text-3); }
    `}</style>
  );
}

const CarSilhouette = ({ size = 120, color = 'var(--text-2)' }) => (
  <svg viewBox="0 0 200 80" style={{ width: '100%', height: 'auto', color }}>
    <path d="M10 60 L 30 60 C 33 70, 47 70, 50 60 L 130 60 C 133 70, 147 70, 150 60 L 185 60 C 190 60, 192 56, 190 52 L 180 40 L 160 25 C 155 22, 148 20, 140 20 L 80 20 C 70 20, 60 24, 52 30 L 25 45 L 12 50 C 8 51, 6 55, 10 60 Z"
      fill="currentColor" opacity="0.15" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    <path d="M62 40 L 80 25 L 110 25 L 110 40 Z" fill="white" stroke="currentColor" strokeWidth="1.2"/>
    <path d="M112 40 L 112 25 L 138 25 C 145 25, 152 27, 158 32 L 168 40 Z" fill="white" stroke="currentColor" strokeWidth="1.2"/>
    <circle cx="40" cy="60" r="9" fill="currentColor" opacity="0.4"/>
    <circle cx="140" cy="60" r="9" fill="currentColor" opacity="0.4"/>
    <circle cx="40" cy="60" r="4" fill="white"/>
    <circle cx="140" cy="60" r="4" fill="white"/>
  </svg>
);

// ============================================================
// V1 — Stepper form left, result hero right
// ============================================================
function FipeV1() {
  return (
    <div className="fp" style={{ padding:24, height:'100%', display:'flex', flexDirection:'column', gap:14 }}>
      <FipeStyles />
      <div>
        <div style={{ fontSize:18, fontWeight:600, letterSpacing:'-0.01em' }}>Tabela FIPE</div>
        <div style={{ fontSize:12.5, color:'var(--text-3)', marginTop:2 }}>Consulte o preço médio de mercado de qualquer veículo no Brasil.</div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'420px 1fr', gap:14, flex:1, minHeight:0 }}>
        {/* Form */}
        <div className="pane" style={{ padding:'22px 24px', display:'flex', flexDirection:'column', gap:16 }}>
          {/* Type tabs */}
          <div style={{ display:'flex', border:'1px solid var(--border)', borderRadius:8, overflow:'hidden', background:'var(--surface)' }}>
            {[
              ['Carros', true],
              ['Motos', false],
              ['Caminhões', false],
            ].map(([l, on], i) => (
              <button key={l} style={{ flex:1, padding:'9px 0', background: on ? '#fff' : 'transparent', color: on ? 'var(--accent)' : 'var(--text-2)', fontWeight: on ? 600 : 500, fontSize:13, borderLeft: i ? '1px solid var(--border)' : 'none' }}>{l}</button>
            ))}
          </div>

          {/* Steps */}
          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            {[
              { n:1, l:'Marca', v:'Volkswagen', done:true },
              { n:2, l:'Modelo', v:'Golf 1.4 TSI Comfortline 16V', done:true },
              { n:3, l:'Ano', v:'2020 / Gasolina', active:true },
              { n:4, l:'Versão', v:null },
            ].map((s, i) => (
              <div key={i} style={{ display:'flex', alignItems:'center', gap:12 }}>
                <span className={`step-num ${s.done ? 'done' : ''} ${s.active ? 'active' : ''}`}>
                  {s.done ? <Icons.Check size={10} sw={3}/> : s.n}
                </span>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:10.5, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:'0.04em', fontWeight:600 }}>{s.l}</div>
                  <button className="select-pill" style={{ marginTop:4, padding:'8px 12px', width:'100%', borderColor: s.active ? 'var(--accent)' : 'var(--border-strong)', boxShadow: s.active ? '0 0 0 3px var(--accent-soft)' : 'none' }}>
                    <span style={{ fontSize:13, fontWeight: s.v ? 600 : 400, color: s.v ? 'var(--text)' : 'var(--text-4)', flex:1, textAlign:'left' }}>{s.v ?? `Selecione ${s.l.toLowerCase()}…`}</span>
                    <Icons.Chevron size={12}/>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div style={{ flex:1 }}/>
          <button className="btn btn-primary" style={{ justifyContent:'center', padding:'10px 0' }}>
            <Icons.Search size={13}/> Consultar preço
          </button>
        </div>

        {/* Result hero */}
        <div className="pane" style={{ display:'flex', flexDirection:'column', overflow:'hidden' }}>
          <div style={{ padding:'24px 28px', display:'flex', alignItems:'center', gap:18, background:'var(--surface)', borderBottom:'1px solid var(--border)' }}>
            <div style={{ width:120, height:60, background:'#fff', borderRadius:8, border:'1px solid var(--border)', padding:6 }}>
              <CarSilhouette />
            </div>
            <div style={{ flex:1 }}>
              <div className="chip chip-accent" style={{ marginBottom:6 }}>Carro · 2020</div>
              <div style={{ fontSize:18, fontWeight:700, letterSpacing:'-0.01em' }}>Volkswagen Golf 1.4 TSI</div>
              <div style={{ fontSize:12.5, color:'var(--text-3)', marginTop:2 }}>Comfortline 16V · Gasolina · Automático</div>
            </div>
            <span className="chip mono">cod 005340-3</span>
          </div>

          <div style={{ flex:1, padding:'28px', display:'grid', gridTemplateColumns:'1.3fr 1fr', gap:24, alignItems:'center' }}>
            <div>
              <div className="label">Preço médio FIPE</div>
              <div className="big-num" style={{ fontSize:62, color:'var(--text)', lineHeight:1, marginTop:6 }}>
                <span style={{ fontSize:24, color:'var(--text-3)', fontWeight:600 }}>R$ </span>118.345
              </div>
              <div style={{ display:'flex', alignItems:'center', gap:8, marginTop:10, fontSize:12.5, color:'var(--text-3)' }}>
                <Icons.Calendar size={12}/>
                <span>Referência: maio/2026</span>
                <span>·</span>
                <span className="mono">12ª pesquisa</span>
              </div>
            </div>
            <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
              <div style={{ padding:'12px 14px', borderRadius:8, background:'var(--add-soft)', display:'flex', alignItems:'center', gap:10 }}>
                <Icons.ArrowDown size={14} style={{ transform:'rotate(180deg)', color:'var(--add)' }}/>
                <div>
                  <div style={{ fontSize:11, color:'var(--add)', fontWeight:600 }}>vs. abr/2026</div>
                  <div style={{ fontSize:14, fontWeight:700, color:'var(--add)' }}>+R$ 1.420 · +1,2%</div>
                </div>
              </div>
              <div style={{ padding:'12px 14px', borderRadius:8, background:'var(--del-soft)', display:'flex', alignItems:'center', gap:10 }}>
                <Icons.ArrowDown size={14} style={{ color:'var(--del)' }}/>
                <div>
                  <div style={{ fontSize:11, color:'var(--del)', fontWeight:600 }}>vs. mai/2025</div>
                  <div style={{ fontSize:14, fontWeight:700, color:'var(--del)' }}>−R$ 4.200 · −3,4%</div>
                </div>
              </div>
            </div>
          </div>

          <div style={{ borderTop:'1px solid var(--border)', padding:'12px 22px', background:'var(--surface)', display:'flex', alignItems:'center', gap:12, fontSize:11.5, color:'var(--text-3)' }}>
            <Icons.Sparkle size={12}/>
            Valor de referência. Preço final depende de estado, ano modelo e opcionais.
            <div style={{ flex:1 }}/>
            <button className="btn btn-sm"><Icons.Copy size={11}/></button>
            <button className="btn btn-sm"><Icons.Download size={11}/> PDF</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// V2 — Cascading dropdowns top, result + history grid bottom
// ============================================================
function FipeV2() {
  const history = [
    { brand: 'Honda', model: 'Civic Touring 1.5', year: '2022', price: 'R$ 169.800', delta: '+0,8%', up: true },
    { brand: 'Toyota', model: 'Corolla XEi 2.0', year: '2023', price: 'R$ 175.430', delta: '+1,2%', up: true },
    { brand: 'Fiat', model: 'Strada Volcano 1.3', year: '2024', price: 'R$ 124.900', delta: '−0,4%', up: false },
    { brand: 'Hyundai', model: 'HB20 Comfort 1.0', year: '2021', price: 'R$ 78.450', delta: '+0,2%', up: true },
  ];
  return (
    <div className="fp" style={{ padding:24, height:'100%', display:'flex', flexDirection:'column', gap:14, background:'var(--surface)' }}>
      <FipeStyles />
      {/* Big search row */}
      <div className="pane" style={{ padding:'18px 22px' }}>
        <div style={{ display:'flex', alignItems:'baseline', gap:10, marginBottom:14 }}>
          <div style={{ fontSize:16, fontWeight:600 }}>Consulta FIPE</div>
          <span className="chip">Referência: maio/2026</span>
          <div style={{ flex:1 }}/>
          <div style={{ display:'flex', gap:6 }}>
            {[
              ['Carros', Icons.Car, true],
              ['Motos', Icons.Bolt, false],
              ['Caminhões', Icons.Briefcase, false],
            ].map(([l, IC, on]) => (
              <button key={l} style={{ display:'flex', alignItems:'center', gap:6, padding:'6px 12px', borderRadius:999, background: on ? 'var(--text)' : '#fff', color: on ? '#fff' : 'var(--text-2)', border: on ? '1px solid var(--text)' : '1px solid var(--border)', fontSize:12, fontWeight:500 }}>
                <IC size={12}/>{l}
              </button>
            ))}
          </div>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1.4fr 0.8fr 0.8fr auto', gap:10 }}>
          {[
            ['Marca', 'Volkswagen'],
            ['Modelo', 'Golf 1.4 TSI Comfortline 16V'],
            ['Ano', '2020'],
            ['Combustível', 'Gasolina'],
          ].map(([l, v]) => (
            <div key={l}>
              <div style={{ fontSize:10.5, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:'0.04em', fontWeight:600, marginBottom:6 }}>{l}</div>
              <button className="select-pill" style={{ width:'100%', padding:'10px 12px' }}>
                <span style={{ fontSize:13, fontWeight:500, flex:1, textAlign:'left', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{v}</span>
                <Icons.Chevron size={12}/>
              </button>
            </div>
          ))}
          <div style={{ display:'flex', alignItems:'flex-end' }}>
            <button className="btn btn-primary" style={{ padding:'10px 22px' }}><Icons.Search size={13}/></button>
          </div>
        </div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:14, flex:1, minHeight:0 }}>
        {/* Result card with chart */}
        <div className="pane" style={{ display:'flex', flexDirection:'column', overflow:'hidden' }}>
          <div style={{ padding:'20px 24px', display:'flex', alignItems:'flex-start', gap:18, borderBottom:'1px solid var(--border)' }}>
            <div style={{ width:140, height:70 }}><CarSilhouette /></div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:11, color:'var(--text-3)', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.04em' }}>Volkswagen</div>
              <div style={{ fontSize:20, fontWeight:700, marginTop:2 }}>Golf 1.4 TSI Comfortline 16V</div>
              <div style={{ fontSize:12, color:'var(--text-3)', marginTop:2 }}>2020 · Gasolina · Hatch · cod. 005340-3</div>
            </div>
            <div style={{ textAlign:'right' }}>
              <div className="label">FIPE</div>
              <div className="big-num" style={{ fontSize:32, color:'var(--accent)' }}>R$ 118.345</div>
              <div style={{ fontSize:11.5, color:'var(--add)', fontWeight:600 }}>+1,2% no mês</div>
            </div>
          </div>

          {/* Chart */}
          <div style={{ flex:1, padding:'18px 24px', display:'flex', flexDirection:'column', gap:8 }}>
            <div style={{ display:'flex', alignItems:'baseline', gap:8 }}>
              <div className="label">Histórico 12 meses</div>
              <div style={{ fontSize:11.5, color:'var(--text-3)' }}>R$ 110.000 – R$ 122.000</div>
              <div style={{ flex:1 }}/>
              <span className="chip" style={{ background:'var(--add-soft)', color:'var(--add)' }}>+R$ 1.420 · +1,2%</span>
            </div>
            <div style={{ flex:1, position:'relative' }}>
              <svg viewBox="0 0 360 120" preserveAspectRatio="none" style={{ width:'100%', height:'100%' }}>
                {/* grid */}
                {[0, 30, 60, 90, 120].map(y => (
                  <line key={y} x1="0" x2="360" y1={y} y2={y} stroke="var(--border)" strokeDasharray="2 4"/>
                ))}
                {/* area */}
                <path d="M0 80 L 30 90 L 60 75 L 90 70 L 120 78 L 150 65 L 180 55 L 210 60 L 240 48 L 270 50 L 300 42 L 330 38 L 360 30 L 360 120 L 0 120 Z"
                  fill="var(--accent-soft)"/>
                <path d="M0 80 L 30 90 L 60 75 L 90 70 L 120 78 L 150 65 L 180 55 L 210 60 L 240 48 L 270 50 L 300 42 L 330 38 L 360 30"
                  fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinejoin="round"/>
                <circle cx="360" cy="30" r="4" fill="var(--accent)"/>
                <circle cx="360" cy="30" r="8" fill="var(--accent)" opacity="0.2"/>
              </svg>
              <div style={{ position:'absolute', bottom:-2, left:0, right:0, display:'flex', justifyContent:'space-between', fontSize:10, color:'var(--text-4)' }}>
                {['jun', 'ago', 'out', 'dez', 'fev', 'abr', 'mai'].map(m => <span key={m}>{m}</span>)}
              </div>
            </div>
          </div>
        </div>

        {/* History list */}
        <div className="pane" style={{ display:'flex', flexDirection:'column' }}>
          <div style={{ padding:'14px 18px', borderBottom:'1px solid var(--border)', background:'var(--surface)', display:'flex', alignItems:'center', gap:8 }}>
            <Icons.History size={13}/>
            <div className="label">Consultas recentes</div>
            <div style={{ flex:1 }}/>
            <button className="btn-ghost btn-sm" style={{ color:'var(--text-3)' }}>Ver tudo</button>
          </div>
          <div style={{ flex:1, overflow:'auto' }}>
            {history.map((h, i) => (
              <div key={i} style={{ display:'grid', gridTemplateColumns:'auto 1fr auto', gap:12, padding:'12px 18px', alignItems:'center', borderBottom: i<3 ? '1px solid var(--border)' : 'none' }}>
                <div style={{ width:42, height:24 }}><CarSilhouette/></div>
                <div style={{ minWidth:0 }}>
                  <div style={{ fontSize:12, color:'var(--text-3)' }}>{h.brand} · {h.year}</div>
                  <div style={{ fontSize:13, fontWeight:500, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{h.model}</div>
                </div>
                <div style={{ textAlign:'right' }}>
                  <div className="big-num" style={{ fontSize:13 }}>{h.price}</div>
                  <div style={{ fontSize:11, color: h.up ? 'var(--add)' : 'var(--del)', fontWeight:600 }}>{h.delta}</div>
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
// V3 — Wide cards: search top, big result hero spanning full width
// ============================================================
function FipeV3() {
  return (
    <div className="fp" style={{ padding:24, height:'100%', display:'flex', flexDirection:'column', gap:14 }}>
      <FipeStyles />
      {/* Search */}
      <div style={{ display:'flex', alignItems:'center', gap:14, padding:'14px 18px', background:'var(--text)', borderRadius:14, color:'#fff' }}>
        <Icons.Car size={18}/>
        <div style={{ fontWeight:600 }}>FIPE</div>
        <div style={{ width:1, height:18, background:'rgba(255,255,255,0.15)' }}/>
        <div style={{ flex:1, display:'flex', alignItems:'center', gap:6 }}>
          <Icons.Search size={14} sw={2}/>
          <input
            defaultValue="golf 2020"
            style={{ background:'transparent', border:'none', outline:'none', color:'#fff', fontSize:14, flex:1 }}
            placeholder="Busque por marca, modelo ou código FIPE…"
          />
          <span className="kbd" style={{ background:'rgba(255,255,255,0.1)', color:'#fff', border:'1px solid rgba(255,255,255,0.15)' }}>⌘K</span>
        </div>
        <button style={{ padding:'7px 14px', borderRadius:8, background:'var(--accent)', color:'#fff', fontSize:13, fontWeight:600 }}>Consultar</button>
      </div>

      {/* Hero result wide */}
      <div className="pane" style={{ flex:1, minHeight:0, display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:0, overflow:'hidden' }}>
        {/* Visual */}
        <div style={{ position:'relative', background:'linear-gradient(135deg, var(--accent-soft), var(--surface))', padding:'32px', display:'flex', flexDirection:'column', justifyContent:'space-between', borderRight:'1px solid var(--border)' }}>
          <div>
            <div style={{ fontSize:11, color:'var(--accent)', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.06em' }}>Volkswagen</div>
            <div style={{ fontSize:30, fontWeight:700, letterSpacing:'-0.02em', marginTop:6, textWrap:'balance' }}>Golf 1.4 TSI Comfortline</div>
            <div style={{ fontSize:13, color:'var(--text-3)', marginTop:6 }}>Hatch · 1.4 turbo · 150cv · DSG</div>
          </div>
          <div style={{ position:'absolute', right:'-20px', bottom:'-10px', width:'70%', opacity:0.9 }}>
            <CarSilhouette />
          </div>
          <div style={{ display:'flex', gap:6, position:'relative', zIndex:1 }}>
            <span className="chip" style={{ background:'#fff' }}>2020</span>
            <span className="chip" style={{ background:'#fff' }}>Gasolina</span>
            <span className="chip" style={{ background:'#fff' }}>cod. 005340-3</span>
          </div>
        </div>

        {/* Price big */}
        <div style={{ padding:'32px', display:'flex', flexDirection:'column', justifyContent:'center', borderRight:'1px solid var(--border)' }}>
          <div className="label">Preço médio FIPE</div>
          <div className="big-num" style={{ fontSize:60, color:'var(--text)', lineHeight:1, marginTop:8 }}>
            <div style={{ fontSize:16, color:'var(--text-3)', fontWeight:600, marginBottom:4 }}>R$</div>
            118.345
          </div>
          <div style={{ marginTop:14, display:'flex', flexDirection:'column', gap:6 }}>
            <div style={{ display:'flex', alignItems:'center', gap:8, fontSize:12 }}>
              <span style={{ width:8, height:8, borderRadius:'50%', background:'var(--add)' }}/>
              <span style={{ color:'var(--text-3)' }}>Mês:</span>
              <b style={{ color:'var(--add)' }}>+R$ 1.420 (+1,2%)</b>
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:8, fontSize:12 }}>
              <span style={{ width:8, height:8, borderRadius:'50%', background:'var(--del)' }}/>
              <span style={{ color:'var(--text-3)' }}>Ano:</span>
              <b style={{ color:'var(--del)' }}>−R$ 4.200 (−3,4%)</b>
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:8, fontSize:12 }}>
              <span style={{ width:8, height:8, borderRadius:'50%', background:'var(--text-3)' }}/>
              <span style={{ color:'var(--text-3)' }}>Referência:</span>
              <b>mai/2026</b>
            </div>
          </div>
        </div>

        {/* Comparison */}
        <div style={{ padding:'32px', display:'flex', flexDirection:'column', gap:14 }}>
          <div className="label">Comparativo de mercado</div>
          {[
            ['FIPE (média)', '118.345', 'var(--accent)', 60],
            ['OLX (anúncios)', '112.700', 'var(--text-3)', 56],
            ['WebMotors', '124.900', 'var(--text-3)', 64],
            ['Concessionária', '129.500', 'var(--text-3)', 70],
          ].map(([l, v, c, w], i) => (
            <div key={i}>
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:12, marginBottom:4 }}>
                <span style={{ color:'var(--text-2)' }}>{l}</span>
                <span className="mono" style={{ fontWeight:600, color:'var(--text)' }}>R$ {v}</span>
              </div>
              <div style={{ height:5, background:'var(--surface-2)', borderRadius:3 }}>
                <div style={{ width: `${w}%`, height:'100%', background:c, borderRadius:3 }}/>
              </div>
            </div>
          ))}
          <div style={{ flex:1 }}/>
          <div style={{ display:'flex', gap:6 }}>
            <button className="btn btn-sm" style={{ flex:1, justifyContent:'center' }}><Icons.Copy size={11}/> Copiar</button>
            <button className="btn btn-sm" style={{ flex:1, justifyContent:'center' }}><Icons.Star size={11}/> Salvar</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// V4 — Side-by-side comparison: two vehicles
// ============================================================
function FipeV4() {
  const veh = [
    {
      brand: 'Volkswagen', model: 'Golf 1.4 TSI Comfortline', year: '2020', fuel: 'Gasolina',
      price: '118.345', delta:'+1,2%', up:true, code:'005340-3', km:'45 mil', segment:'Hatch médio',
    },
    {
      brand: 'Honda', model: 'Civic Touring 1.5 Turbo', year: '2020', fuel: 'Gasolina',
      price: '142.890', delta:'+0,4%', up:true, code:'002088-7', km:'52 mil', segment:'Sedan médio',
    },
  ];
  return (
    <div className="fp" style={{ padding:24, height:'100%', display:'flex', flexDirection:'column', gap:14 }}>
      <FipeStyles />
      <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between' }}>
        <div>
          <div style={{ fontSize:18, fontWeight:600 }}>Comparar veículos</div>
          <div style={{ fontSize:12.5, color:'var(--text-3)', marginTop:2 }}>Preço FIPE e características lado a lado.</div>
        </div>
        <div style={{ display:'flex', gap:8 }}>
          <button className="btn"><Icons.Plus size={13}/> Adicionar 3º</button>
          <button className="btn"><Icons.Download size={13}/> Exportar</button>
        </div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14, flex:1, minHeight:0 }}>
        {veh.map((v, i) => (
          <div key={i} className="pane" style={{ display:'flex', flexDirection:'column', overflow:'hidden' }}>
            {/* Vehicle header */}
            <div style={{ padding:'18px 22px', display:'flex', alignItems:'center', gap:14, borderBottom:'1px solid var(--border)' }}>
              <div style={{ width:84, height:42 }}><CarSilhouette /></div>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:11, color:'var(--text-3)', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.04em' }}>{v.brand}</div>
                <div style={{ fontSize:15, fontWeight:700, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{v.model}</div>
                <div style={{ fontSize:11.5, color:'var(--text-3)', marginTop:2 }}>{v.year} · {v.fuel}</div>
              </div>
              <button className="btn-ghost btn-sm" style={{ color:'var(--text-3)' }}><Icons.X size={12}/></button>
            </div>

            {/* Price */}
            <div style={{ padding:'20px 22px', background:'var(--surface)', display:'flex', alignItems:'center', gap:14 }}>
              <div style={{ flex:1 }}>
                <div className="label">Preço FIPE</div>
                <div className="big-num" style={{ fontSize:36, color: i===0 ? 'var(--accent)' : 'var(--text)', marginTop:2 }}>
                  <span style={{ fontSize:14, color:'var(--text-3)', fontWeight:600 }}>R$ </span>{v.price}
                </div>
              </div>
              <div style={{ textAlign:'right', display:'flex', flexDirection:'column', alignItems:'flex-end', gap:6 }}>
                <span className="chip" style={{ background:'var(--add-soft)', color:'var(--add)' }}>
                  <Icons.ArrowDown size={10} style={{ transform:'rotate(180deg)' }}/> {v.delta}
                </span>
                <span style={{ fontSize:11, color:'var(--text-3)' }}>mai/2026</span>
              </div>
            </div>

            {/* Spec rows */}
            <div style={{ flex:1, padding:'4px 22px' }}>
              {[
                ['Código FIPE', v.code],
                ['Combustível', v.fuel],
                ['Ano modelo', v.year],
                ['Segmento', v.segment],
                ['Quilometragem média', v.km],
                ['Variação 12 meses', i===0 ? '−3,4%' : '+0,8%'],
                ['Valor de seguro estimado', i===0 ? 'R$ 4.200/ano' : 'R$ 4.900/ano'],
              ].map(([l, val], idx) => (
                <div key={l} style={{ display:'flex', justifyContent:'space-between', padding:'10px 0', borderBottom: idx<6 ? '1px solid var(--border)' : 'none', fontSize:12.5 }}>
                  <span style={{ color:'var(--text-3)' }}>{l}</span>
                  <span style={{ fontWeight:500 }}>{val}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom diff bar */}
      <div className="pane" style={{ padding:'14px 20px', display:'flex', alignItems:'center', gap:14, background:'var(--surface)' }}>
        <Icons.ArrowLeftRight size={14}/>
        <span className="label">Diferença</span>
        <span className="chip"><b style={{ color:'var(--del)' }}>R$ 24.545</b> mais caro</span>
        <span className="chip">Honda é <b>+20,7%</b></span>
        <span className="chip">Honda valorizou <b>+4,2 p.p.</b> a mais nos últimos 12 meses</span>
        <div style={{ flex:1 }}/>
        <button className="btn btn-primary btn-sm"><Icons.Copy size={11}/> Compartilhar comparação</button>
      </div>
    </div>
  );
}

Object.assign(window, { FipeV1, FipeV2, FipeV3, FipeV4 });
