/* eslint-disable */
// 4 variations of a "keep screen on" / wake-lock tool. Light theme, Inter.

function ScrStyles() {
  return (
    <style>{`
      .scr { font-family: var(--font); color: var(--text); background: var(--bg); }
      .scr .pane { background:#fff; border:1px solid var(--border); border-radius:var(--radius); }
      .scr .big-num {
        font-family: var(--font);
        font-variant-numeric: tabular-nums;
        font-weight: 700; letter-spacing:-0.04em;
      }
      .scr .pulse {
        position:relative; width:84px; height:84px; border-radius:50%;
        background:var(--accent-soft);
        display:flex; align-items:center; justify-content:center;
        color:var(--accent);
      }
      .scr .pulse::before {
        content:''; position:absolute; inset:-10px; border-radius:50%;
        border:2px solid var(--accent); opacity:0.25;
      }
      .scr .pulse::after {
        content:''; position:absolute; inset:-20px; border-radius:50%;
        border:1px solid var(--accent); opacity:0.10;
      }
    `}</style>
  );
}

// ============================================================
// V1 — Centered hero status + preset durations + activity log
// ============================================================
function ScrV1() {
  return (
    <div className="scr" style={{ padding:24, height:'100%', display:'flex', flexDirection:'column', gap:14 }}>
      <ScrStyles />
      <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between' }}>
        <div>
          <div style={{ fontSize:18, fontWeight:600, letterSpacing:'-0.01em' }}>Manter tela ligada</div>
          <div style={{ fontSize:12.5, color:'var(--text-3)', marginTop:2 }}>Impede que o sistema escureça a tela ou entre em suspensão.</div>
        </div>
        <span className="chip" style={{ background:'var(--add-soft)', color:'var(--add)' }}>
          <span style={{ width:6, height:6, borderRadius:'50%', background:'var(--add)' }}/> Ativo
        </span>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:14, flex:1, minHeight:0 }}>
        {/* Stage */}
        <div className="pane" style={{ position:'relative', overflow:'hidden', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:18, padding:32 }}>
          <div style={{ position:'absolute', inset:0, background:'radial-gradient(circle at 50% 35%, var(--accent-soft) 0%, transparent 55%)' }}/>
          <div style={{ position:'relative', display:'flex', flexDirection:'column', alignItems:'center', gap:14 }}>
            <div className="pulse"><Icons.Sun size={28}/></div>
            <div className="label">Tela permanecerá ligada por</div>
            <div className="big-num" style={{ fontSize:72, color:'var(--text)' }}>
              <span style={{ color:'var(--accent)' }}>00</span><span style={{ color:'var(--text-4)' }}>:</span><span style={{ color:'var(--text)' }}>23</span><span style={{ color:'var(--text-4)' }}>:</span><span style={{ color:'var(--text-3)' }}>42</span>
            </div>
            <div style={{ fontSize:12, color:'var(--text-3)' }}>até 15:18 · 20 mai</div>
            <div style={{ display:'flex', gap:10, marginTop:10 }}>
              <button className="btn"><Icons.Plus size={13}/> +15min</button>
              <button className="btn btn-primary" style={{ padding:'10px 22px' }}><Icons.Pause size={13}/> Pausar</button>
              <button className="btn"><Icons.Stop size={13}/></button>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
          {/* Presets */}
          <div className="pane" style={{ padding:'18px 20px', display:'flex', flexDirection:'column', gap:12 }}>
            <div className="label">Duração</div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:8 }}>
              {[
                ['15 min', false],
                ['30 min', true],
                ['1 hora', false],
                ['2 horas', false],
                ['Indef.', false],
                ['Custom', false],
              ].map(([l, on]) => (
                <button key={l} style={{ padding:'10px 0', borderRadius:8, border:'1px solid var(--border-strong)', background: on ? 'var(--accent)' : '#fff', color: on ? '#fff' : 'var(--text-2)', fontSize:12.5, fontWeight: on ? 600 : 500 }}>{l}</button>
              ))}
            </div>
          </div>

          {/* Behavior */}
          <div className="pane" style={{ padding:'18px 20px', display:'flex', flexDirection:'column', gap:8 }}>
            <div className="label" style={{ marginBottom:4 }}>Comportamento</div>
            {[
              ['Manter tela acesa', true, Icons.Sun],
              ['Bloquear protetor de tela', true, Icons.Lock],
              ['Som curto ao expirar', false, Icons.Bolt],
              ['Modo escuro automático', false, Icons.Moon],
            ].map(([l, on, IC]) => (
              <label key={l} style={{ display:'flex', alignItems:'center', gap:10, padding:'8px 0' }}>
                <IC size={13}/>
                <span style={{ fontSize:12.5, color:'var(--text-2)', flex:1 }}>{l}</span>
                <span style={{ width:32, height:18, borderRadius:999, background: on ? 'var(--accent)' : 'var(--border-strong)', position:'relative' }}>
                  <span style={{ position:'absolute', top:2, left: on ? 16 : 2, width:14, height:14, borderRadius:'50%', background:'#fff' }}/>
                </span>
              </label>
            ))}
          </div>

          {/* Recent */}
          <div className="pane" style={{ padding:'14px 18px', flex:1 }}>
            <div className="label" style={{ marginBottom:8 }}>Atividade recente</div>
            <div style={{ display:'flex', flexDirection:'column', gap:6, fontSize:12 }}>
              {[
                ['Ativado por 30 min', 'agora', 'var(--accent)'],
                ['Expirado após 1h12', '13:50', 'var(--text-3)'],
                ['Pausado manualmente', '11:14', 'var(--text-3)'],
              ].map(([l, t, c], i) => (
                <div key={i} style={{ display:'flex', alignItems:'center', gap:8 }}>
                  <span style={{ width:6, height:6, borderRadius:'50%', background:c }}/>
                  <span style={{ flex:1, color:'var(--text-2)' }}>{l}</span>
                  <span style={{ color:'var(--text-4)' }}>{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// V2 — Massive toggle (off state shown), small details
// ============================================================
function ScrV2() {
  return (
    <div className="scr" style={{ height:'100%', display:'flex', flexDirection:'column', background:'var(--surface)', padding:32 }}>
      <ScrStyles />
      <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', flex:1, gap:24 }}>

        <div style={{ textAlign:'center', maxWidth:520 }}>
          <div style={{ fontSize:11.5, color:'var(--text-3)', letterSpacing:'0.04em', textTransform:'uppercase', fontWeight:600 }}>Status</div>
          <div style={{ fontSize:42, fontWeight:700, letterSpacing:'-0.025em', color:'var(--text)', marginTop:6 }}>Tela permanece ligada</div>
          <div style={{ fontSize:13, color:'var(--text-3)', marginTop:8 }}>O computador não vai dormir ou bloquear automaticamente enquanto esta aba estiver aberta.</div>
        </div>

        {/* The big switch */}
        <div style={{ display:'flex', alignItems:'center', gap:24, padding:'24px 32px', background:'#fff', borderRadius:999, border:'1px solid var(--border)', boxShadow:'var(--shadow)' }}>
          <Icons.Sun size={20} sw={2}/>
          <div style={{ width:88, height:48, borderRadius:999, background:'var(--accent)', position:'relative', cursor:'pointer' }}>
            <div style={{ position:'absolute', top:4, left: 44, width:40, height:40, borderRadius:'50%', background:'#fff', boxShadow:'0 2px 6px rgba(0,0,0,0.18)' }}/>
          </div>
          <Icons.Moon size={20}/>
        </div>

        {/* Duration cards row */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(5, minmax(0, 140px))', gap:10 }}>
          {[
            ['15', 'min', false],
            ['30', 'min', false],
            ['1', 'hora', true],
            ['2', 'horas', false],
            ['∞', 'indef.', false],
          ].map(([n, u, on], i) => (
            <div key={i} style={{
              padding:'16px 0', borderRadius:'var(--radius)',
              background: on ? '#fff' : 'transparent',
              border: on ? '1.5px solid var(--accent)' : '1px solid var(--border)',
              textAlign:'center',
              boxShadow: on ? '0 0 0 4px var(--accent-soft)' : 'none',
            }}>
              <div className="big-num" style={{ fontSize:30, color: on ? 'var(--accent)' : 'var(--text)' }}>{n}</div>
              <div style={{ fontSize:11, color:'var(--text-3)', marginTop:2 }}>{u}</div>
            </div>
          ))}
        </div>

        {/* Live countdown chip */}
        <div style={{ display:'flex', alignItems:'center', gap:14, padding:'10px 18px', background:'#fff', borderRadius:999, border:'1px solid var(--border)', fontSize:12.5 }}>
          <Icons.Clock size={13}/>
          <span style={{ color:'var(--text-3)' }}>Restante</span>
          <span className="mono big-num" style={{ fontSize:14, color:'var(--text)' }}>00:42:18</span>
          <div style={{ width:1, height:14, background:'var(--border)' }}/>
          <Icons.Battery size={14}/>
          <span style={{ color:'var(--text-3)' }}>Bateria</span>
          <span style={{ color:'var(--text)', fontWeight:600 }}>82%</span>
          <div style={{ width:1, height:14, background:'var(--border)' }}/>
          <span style={{ color:'var(--text-3)' }}>Aba ativa</span>
          <span style={{ color:'var(--add)', fontWeight:600 }}>✓</span>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// V3 — Dashboard layout: status + activity timeline + scheduled
// ============================================================
function ScrV3() {
  return (
    <div className="scr" style={{ padding:24, height:'100%', display:'grid', gridTemplateRows:'auto 1fr', gap:14 }}>
      <ScrStyles />
      {/* KPI strip */}
      <div style={{ display:'grid', gridTemplateColumns:'1.5fr 1fr 1fr 1fr', gap:12 }}>
        <div className="pane" style={{ padding:'16px 20px', display:'flex', alignItems:'center', gap:14, background:'linear-gradient(180deg, #fff, var(--accent-soft))' }}>
          <div style={{ width:42, height:42, borderRadius:10, background:'var(--accent)', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center' }}>
            <Icons.Sun size={18} sw={2}/>
          </div>
          <div>
            <div style={{ fontSize:11.5, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:'0.04em', fontWeight:600 }}>Estado atual</div>
            <div style={{ fontSize:18, fontWeight:700, marginTop:2 }}>Ativo · 42 min restantes</div>
          </div>
          <div style={{ flex:1 }}/>
          <button className="btn btn-primary"><Icons.Pause size={13}/> Pausar</button>
        </div>
        {[
          ['Hoje', '3h 14min', Icons.Clock],
          ['Esta semana', '18h 02min', Icons.Calendar],
          ['Sessões', '12 ativadas', Icons.Power],
        ].map(([l, v, IC]) => (
          <div key={l} className="pane" style={{ padding:'16px 20px', display:'flex', alignItems:'center', gap:12 }}>
            <IC size={16} />
            <div>
              <div style={{ fontSize:11, color:'var(--text-3)' }}>{l}</div>
              <div style={{ fontSize:18, fontWeight:700 }}>{v}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1.6fr 1fr', gap:14, minHeight:0 }}>
        {/* Activity timeline */}
        <div className="pane" style={{ padding:'18px 22px', display:'flex', flexDirection:'column', gap:16, minHeight:0 }}>
          <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between' }}>
            <div>
              <div className="label">Atividade hoje</div>
              <div style={{ fontSize:15, fontWeight:600, marginTop:2 }}>20 mai · terça</div>
            </div>
            <div style={{ display:'flex', gap:6, fontSize:11.5, color:'var(--text-3)' }}>
              <span style={{ display:'flex', alignItems:'center', gap:4 }}>
                <span style={{ width:8, height:8, background:'var(--accent)', borderRadius:2 }}/> ativa
              </span>
              <span style={{ display:'flex', alignItems:'center', gap:4 }}>
                <span style={{ width:8, height:8, background:'var(--surface-2)', borderRadius:2 }}/> ociosa
              </span>
            </div>
          </div>
          {/* Timeline: 24 hour bar */}
          <div>
            <div style={{ display:'flex', gap:2, height:36, alignItems:'flex-end' }}>
              {Array.from({ length: 24 }).map((_, h) => {
                const active =
                  (h >= 8 && h < 10) ||
                  (h >= 10 && h < 12) ||
                  (h >= 14 && h < 16);
                const partial = h === 16;
                return (
                  <div key={h} style={{ flex:1, height:'100%', borderRadius:3, background: partial ? 'linear-gradient(90deg, var(--accent), var(--surface-2))' : active ? 'var(--accent)' : 'var(--surface-2)' }}/>
                );
              })}
            </div>
            <div style={{ display:'flex', justifyContent:'space-between', fontSize:10.5, color:'var(--text-4)', marginTop:6 }}>
              <span>00h</span><span>06h</span><span>12h</span><span>18h</span><span>24h</span>
            </div>
          </div>

          {/* Sessions list */}
          <div style={{ flex:1, overflow:'auto', marginTop:6 }}>
            <div className="label" style={{ marginBottom:8 }}>Sessões</div>
            {[
              ['Apresentação cliente', '14:30 – agora', '42 min restantes', 'var(--accent)', true],
              ['Análise de dados', '10:14 – 11:50', '1h 36min', 'var(--text-3)', false],
              ['Reunião quinta', '08:00 – 09:48', '1h 48min', 'var(--text-3)', false],
            ].map(([l, t, d, c, on], i) => (
              <div key={i} style={{ display:'grid', gridTemplateColumns:'4px 1fr auto', gap:14, alignItems:'center', padding:'10px 0', borderBottom: i<2 ? '1px solid var(--border)' : 'none' }}>
                <div style={{ width:4, alignSelf:'stretch', background:c, borderRadius:2 }}/>
                <div>
                  <div style={{ fontSize:13, fontWeight:500 }}>{l}</div>
                  <div style={{ fontSize:11.5, color:'var(--text-3)', marginTop:2 }}>{t}</div>
                </div>
                <div style={{ textAlign:'right' }}>
                  <div className="mono" style={{ fontSize:12, fontWeight:600, color: on ? 'var(--accent)' : 'var(--text)' }}>{d}</div>
                  {on && <div style={{ fontSize:10, color:'var(--accent)', fontWeight:600 }}>● em curso</div>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scheduled */}
        <div className="pane" style={{ padding:'18px 22px', display:'flex', flexDirection:'column', gap:14 }}>
          <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between' }}>
            <div className="label">Agendados</div>
            <button className="btn-ghost btn-sm" style={{ color:'var(--accent)' }}><Icons.Plus size={11}/> Novo</button>
          </div>
          {[
            ['Daily', '09:00 – 09:30', 'Seg–Sex', 'var(--accent)'],
            ['Focus', '13:30 – 15:30', 'Seg / Qua', 'oklch(0.55 0.18 290)'],
            ['Apresentação', '16:00 – 17:00', '22 mai', 'oklch(0.55 0.16 50)'],
          ].map(([n, t, d, c], i) => (
            <div key={i} style={{ padding:'12px 14px', borderRadius:8, background:'var(--surface)', border:'1px solid var(--border)' }}>
              <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                <span style={{ width:8, height:8, borderRadius:2, background:c }}/>
                <span style={{ fontSize:13, fontWeight:600 }}>{n}</span>
                <div style={{ flex:1 }}/>
                <button className="btn-ghost btn-sm" style={{ padding:2 }}><Icons.Chevron size={11}/></button>
              </div>
              <div style={{ display:'flex', alignItems:'center', gap:10, marginTop:6, fontSize:11.5, color:'var(--text-3)' }}>
                <Icons.Clock size={11}/> <span className="mono">{t}</span>
                <Icons.Calendar size={11}/> <span>{d}</span>
              </div>
            </div>
          ))}
          <div style={{ flex:1 }}/>
          <div style={{ padding:'10px 12px', borderRadius:8, background:'var(--accent-soft)', display:'flex', alignItems:'flex-start', gap:8 }}>
            <Icons.Sparkle size={13}/>
            <div style={{ fontSize:11.5, color:'var(--accent)', lineHeight:1.4 }}>
              Use horários recorrentes para evitar suspensão durante reuniões.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// V4 — Wide command bar across, animated dial center, tiny chips
// ============================================================
function ScrV4() {
  return (
    <div className="scr" style={{ padding:32, height:'100%', display:'flex', flexDirection:'column', gap:18 }}>
      <ScrStyles />
      <div style={{ display:'grid', gridTemplateColumns:'1fr auto 1fr', gap:32, alignItems:'center', flex:1, minHeight:0 }}>
        {/* Left: title + controls */}
        <div style={{ display:'flex', flexDirection:'column', gap:18 }}>
          <div>
            <div className="label">Coffee mode</div>
            <div style={{ fontSize:32, fontWeight:700, letterSpacing:'-0.02em', marginTop:4, textWrap:'balance' }}>Não deixe seu computador dormir.</div>
            <div style={{ fontSize:13, color:'var(--text-3)', marginTop:8, maxWidth:380, textWrap:'pretty' }}>Útil durante leituras longas, apresentações, monitoramento ou downloads sem precisar mexer no sistema.</div>
          </div>

          <div style={{ display:'flex', gap:8 }}>
            <button className="btn btn-primary" style={{ padding:'10px 18px' }}><Icons.Coffee size={14}/> Ativar agora</button>
            <button className="btn"><Icons.Clock size={13}/> Agendar</button>
          </div>

          <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
            {['15min', '30min', '1h', '2h', '4h', 'Indefinido'].map((l, i) => (
              <button key={l} style={{ padding:'5px 12px', borderRadius:999, background: i===2 ? 'var(--text)' : 'var(--surface)', color: i===2 ? '#fff' : 'var(--text-2)', border:'1px solid', borderColor: i===2 ? 'var(--text)' : 'var(--border)', fontSize:12, fontWeight:500 }}>{l}</button>
            ))}
          </div>
        </div>

        {/* Center dial */}
        <div style={{ width:280, height:280, position:'relative' }}>
          <svg viewBox="0 0 100 100" width="280" height="280" style={{ display:'block' }}>
            <defs>
              <linearGradient id="dialG" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.55 0.18 252)"/>
                <stop offset="100%" stopColor="oklch(0.70 0.15 290)"/>
              </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="44" fill="none" stroke="var(--surface-2)" strokeWidth="6"/>
            <circle cx="50" cy="50" r="44" fill="none" stroke="url(#dialG)" strokeWidth="6"
              strokeDasharray={`${2 * Math.PI * 44 * 0.42} ${2 * Math.PI * 44}`}
              strokeLinecap="round"
              transform="rotate(-90 50 50)"/>
            {/* tick marks */}
            {Array.from({ length: 12 }).map((_, i) => {
              const a = (i / 12) * 2 * Math.PI - Math.PI / 2;
              const x1 = 50 + Math.cos(a) * 36;
              const y1 = 50 + Math.sin(a) * 36;
              const x2 = 50 + Math.cos(a) * 32;
              const y2 = 50 + Math.sin(a) * 32;
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--border)" strokeWidth="0.5"/>;
            })}
          </svg>
          <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:4 }}>
            <div style={{ fontSize:10, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:'0.06em', fontWeight:600 }}>Restante</div>
            <div className="big-num" style={{ fontSize:48, color:'var(--text)' }}>00:42</div>
            <div style={{ fontSize:11, color:'var(--text-3)' }}>de 01:00</div>
            <button className="btn btn-sm" style={{ marginTop:10 }}><Icons.Plus size={11}/> +15min</button>
          </div>
        </div>

        {/* Right: state chips + tips */}
        <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
          {[
            { i: Icons.Sun, l: 'Tela', s: 'Permanece acesa', c: 'var(--accent)' },
            { i: Icons.Lock, l: 'Bloqueio', s: 'Desativado', c: 'var(--accent)' },
            { i: Icons.Moon, l: 'Suspensão', s: 'Adiada', c: 'var(--accent)' },
            { i: Icons.Battery, l: 'Bateria', s: '82% · 3h 12min', c: 'var(--text-3)' },
          ].map((row, i) => (
            <div key={i} style={{ display:'flex', alignItems:'center', gap:14, padding:'14px 16px', background:'#fff', border:'1px solid var(--border)', borderRadius:'var(--radius)' }}>
              <div style={{ width:32, height:32, borderRadius:8, background:'var(--surface)', display:'flex', alignItems:'center', justifyContent:'center', color: row.c }}>
                <row.i size={15}/>
              </div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:11.5, color:'var(--text-3)' }}>{row.l}</div>
                <div style={{ fontSize:13, fontWeight:600 }}>{row.s}</div>
              </div>
              {i < 3 && <span style={{ width:6, height:6, borderRadius:'50%', background:'var(--add)' }}/>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ScrV1, ScrV2, ScrV3, ScrV4 });
