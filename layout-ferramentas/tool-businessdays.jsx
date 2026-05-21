/* eslint-disable */
// 4 variations of a business-days calculator. Light theme, Inter.

function BdStyles() {
  return (
    <style>{`
      .bd { font-family: var(--font); color: var(--text); background: var(--bg); }
      .bd .pane { background:#fff; border:1px solid var(--border); border-radius:var(--radius); }
      .bd .big-num { font-variant-numeric: tabular-nums; font-weight: 700; letter-spacing:-0.04em; }
      .bd .day {
        aspect-ratio:1; display:flex; align-items:center; justify-content:center;
        font-size:12px; color:var(--text-2); border-radius:6px;
        position:relative;
      }
      .bd .day.dim { color:var(--text-4); }
      .bd .day.we { color:var(--text-4); background: var(--surface); }
      .bd .day.range { background: var(--accent-soft); color: var(--accent); font-weight:600; }
      .bd .day.range.start, .bd .day.range.end { background: var(--accent); color:#fff; }
      .bd .day.holiday::after {
        content:''; position:absolute; bottom:4px; width:4px; height:4px; border-radius:50%; background:oklch(0.58 0.20 25);
      }
      .bd .day.range.holiday { background: color-mix(in oklab, oklch(0.58 0.20 25) 20%, var(--accent-soft)); color: oklch(0.58 0.20 25); }
      .bd .input-pill {
        display:flex; align-items:center; gap:10px; padding:10px 14px;
        border:1px solid var(--border-strong); background:#fff; border-radius:10px;
      }
    `}</style>
  );
}

// Build mock May 2026 calendar layout (May 1 is a Friday)
const MAY_2026 = (() => {
  // Day-of-week of May 1, 2026 — Friday (index 5 if week starts Sun, or 4 if starts Mon)
  // Use Mon-start week. May 1 2026 = Friday -> col 5 (1-indexed).
  const offset = 4; // 4 empty cells before day 1 (Mon=0)
  const days = [];
  for (let i = 0; i < offset; i++) days.push({ blank: true });
  for (let d = 1; d <= 31; d++) {
    const colIdx = (offset + d - 1) % 7;
    const we = colIdx === 5 || colIdx === 6;
    days.push({ d, we, holiday: d === 1 /*labor day*/ || d === 21 /*corpus*/ });
  }
  // pad to multiple of 7
  while (days.length % 7) days.push({ blank: true });
  return days;
})();

function Calendar({ start = 5, end = 22 }) {
  return (
    <div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(7, 1fr)', gap:2, fontSize:10, color:'var(--text-4)', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.04em', padding:'0 2px 6px' }}>
        {['seg','ter','qua','qui','sex','sáb','dom'].map(d => <div key={d} style={{ textAlign:'center' }}>{d}</div>)}
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(7, 1fr)', gap:3 }}>
        {MAY_2026.map((cell, i) => {
          if (cell.blank) return <div key={i}/>;
          const inRange = cell.d >= start && cell.d <= end;
          const isStart = cell.d === start;
          const isEnd = cell.d === end;
          let cls = 'day';
          if (cell.we) cls += ' we';
          if (inRange) cls += ' range';
          if (isStart) cls += ' start';
          if (isEnd) cls += ' end';
          if (cell.holiday) cls += ' holiday';
          return <div key={i} className={cls}>{cell.d}</div>;
        })}
      </div>
    </div>
  );
}

// ============================================================
// V1 — Form left, big number center, calendar preview right
// ============================================================
function BdV1() {
  return (
    <div className="bd" style={{ padding:24, height:'100%', display:'flex', flexDirection:'column', gap:14 }}>
      <BdStyles />
      <div>
        <div style={{ fontSize:18, fontWeight:600, letterSpacing:'-0.01em' }}>Dias úteis</div>
        <div style={{ fontSize:12.5, color:'var(--text-3)', marginTop:2 }}>Calcule a quantidade de dias úteis entre duas datas, considerando feriados.</div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1.1fr 1.2fr 1.2fr', gap:14, flex:1, minHeight:0 }}>
        {/* Inputs */}
        <div className="pane" style={{ padding:'20px 22px', display:'flex', flexDirection:'column', gap:14 }}>
          <div className="label">Período</div>
          <div className="input-pill">
            <Icons.Calendar size={14}/>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:10.5, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:'0.04em' }}>De</div>
              <div className="mono" style={{ fontSize:14, fontWeight:600 }}>05 / 05 / 2026</div>
            </div>
            <Icons.Chevron size={12}/>
          </div>
          <div className="input-pill">
            <Icons.Calendar size={14}/>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:10.5, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:'0.04em' }}>Até</div>
              <div className="mono" style={{ fontSize:14, fontWeight:600 }}>22 / 05 / 2026</div>
            </div>
            <Icons.Chevron size={12}/>
          </div>

          <div className="label" style={{ marginTop:8 }}>Considerar</div>
          <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
            {[
              ['Sábados como úteis', false],
              ['Domingos como úteis', false],
              ['Feriados nacionais', true],
              ['Feriados municipais (SP)', true],
              ['Pontos facultativos', false],
            ].map(([l, on]) => (
              <label key={l} style={{ display:'flex', alignItems:'center', gap:10, padding:'6px 0' }}>
                <span style={{ width:14, height:14, borderRadius:4, border:'1px solid var(--border-strong)', background: on ? 'var(--accent)' : '#fff', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff' }}>
                  {on && <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l4 4 10-10"/></svg>}
                </span>
                <span style={{ fontSize:12.5, color:'var(--text-2)' }}>{l}</span>
              </label>
            ))}
          </div>

          <div className="label" style={{ marginTop:8 }}>Modo</div>
          <div style={{ display:'flex', border:'1px solid var(--border-strong)', borderRadius:6, overflow:'hidden', background:'#fff' }}>
            <button className="btn-sm" style={{ flex:1, padding:'7px 0', background:'var(--accent-soft)', color:'var(--accent)', fontWeight:600 }}>Contar dias</button>
            <button className="btn-sm" style={{ flex:1, padding:'7px 0', borderLeft:'1px solid var(--border)' }}>Somar N dias</button>
          </div>
          <button className="btn btn-primary" style={{ justifyContent:'center', marginTop:6 }}>
            <Icons.Bolt size={13}/> Calcular
          </button>
        </div>

        {/* Hero result */}
        <div className="pane" style={{ padding:'24px', display:'flex', flexDirection:'column', position:'relative', overflow:'hidden' }}>
          <div style={{ position:'absolute', inset:0, background:'radial-gradient(circle at 50% 30%, var(--accent-soft) 0%, transparent 60%)' }}/>
          <div style={{ position:'relative', display:'flex', flexDirection:'column', flex:1, justifyContent:'center', alignItems:'center', gap:14, textAlign:'center' }}>
            <div className="label">Dias úteis no período</div>
            <div className="big-num" style={{ fontSize:112, color:'var(--accent)', lineHeight:0.95 }}>12</div>
            <div style={{ fontSize:13, color:'var(--text-2)' }}>de 5 de mai. a 22 de mai. de 2026</div>
            <div style={{ display:'flex', gap:6, flexWrap:'wrap', justifyContent:'center', marginTop:10 }}>
              <span className="chip">18 dias corridos</span>
              <span className="chip">2 sábados</span>
              <span className="chip">2 domingos</span>
              <span className="chip" style={{ background:'var(--del-soft)', color:'var(--del)' }}>2 feriados</span>
            </div>
          </div>
        </div>

        {/* Calendar */}
        <div className="pane" style={{ padding:'18px 20px', display:'flex', flexDirection:'column', gap:12 }}>
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <Icons.Calendar size={13}/>
            <div style={{ fontSize:13, fontWeight:600 }}>Maio 2026</div>
            <div style={{ flex:1 }}/>
            <button className="btn-ghost btn-sm" style={{ padding:4 }}><Icons.Chevron size={11} style={{ transform:'rotate(180deg)' }}/></button>
            <button className="btn-ghost btn-sm" style={{ padding:4 }}><Icons.Chevron size={11}/></button>
          </div>
          <Calendar />
          <div className="label" style={{ marginTop:4 }}>Legenda</div>
          <div style={{ display:'flex', flexDirection:'column', gap:6, fontSize:11.5, color:'var(--text-2)' }}>
            <div style={{ display:'flex', alignItems:'center', gap:8 }}><span style={{ width:10, height:10, borderRadius:3, background:'var(--accent)' }}/> início / fim</div>
            <div style={{ display:'flex', alignItems:'center', gap:8 }}><span style={{ width:10, height:10, borderRadius:3, background:'var(--accent-soft)', border:'1px solid var(--accent-border)' }}/> dia útil contado</div>
            <div style={{ display:'flex', alignItems:'center', gap:8 }}><span style={{ width:10, height:10, borderRadius:3, background:'var(--surface)' }}/> fim de semana</div>
            <div style={{ display:'flex', alignItems:'center', gap:8 }}><span style={{ width:10, height:10, borderRadius:3, position:'relative', background:'#fff', border:'1px solid var(--border)' }}><span style={{ position:'absolute', bottom:1, left:'50%', transform:'translateX(-50%)', width:3, height:3, borderRadius:'50%', background:'oklch(0.58 0.20 25)' }}/></span> feriado</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// V2 — Two-step horizontal flow: dates → result with breakdown stats
// ============================================================
function BdV2() {
  return (
    <div className="bd" style={{ padding:32, height:'100%', display:'flex', flexDirection:'column', gap:18, background:'var(--surface)' }}>
      <BdStyles />
      <div style={{ display:'flex', alignItems:'baseline', gap:14 }}>
        <div style={{ fontSize:18, fontWeight:600 }}>Calculadora de dias úteis</div>
        <span className="chip">Brasil · feriados nacionais</span>
      </div>

      {/* Horizontal flow */}
      <div className="pane" style={{ padding:'24px 28px', display:'grid', gridTemplateColumns:'1fr auto 1fr auto 0.8fr', gap:24, alignItems:'center' }}>
        <div>
          <div className="label">Data inicial</div>
          <div style={{ display:'flex', alignItems:'center', gap:10, marginTop:6 }}>
            <Icons.Calendar size={18}/>
            <div>
              <div className="big-num" style={{ fontSize:26 }}>05 mai 2026</div>
              <div style={{ fontSize:11.5, color:'var(--text-3)' }}>terça-feira</div>
            </div>
          </div>
        </div>
        <div style={{ display:'flex', flexDirection:'column', alignItems:'center', color:'var(--text-3)' }}>
          <Icons.ArrowRight size={20}/>
          <div style={{ fontSize:10, marginTop:4, textTransform:'uppercase', fontWeight:600, letterSpacing:'0.04em' }}>17 dias</div>
        </div>
        <div>
          <div className="label">Data final</div>
          <div style={{ display:'flex', alignItems:'center', gap:10, marginTop:6 }}>
            <Icons.Calendar size={18}/>
            <div>
              <div className="big-num" style={{ fontSize:26 }}>22 mai 2026</div>
              <div style={{ fontSize:11.5, color:'var(--text-3)' }}>sexta-feira</div>
            </div>
          </div>
        </div>
        <div style={{ height:60, width:1, background:'var(--border)' }}/>
        <div style={{ textAlign:'right' }}>
          <div className="label">Dias úteis</div>
          <div className="big-num" style={{ fontSize:54, color:'var(--accent)', lineHeight:1 }}>12</div>
        </div>
      </div>

      {/* Breakdown grid */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(6, 1fr)', gap:10 }}>
        {[
          ['Corridos', '18', Icons.Calendar],
          ['Úteis', '12', Icons.Briefcase, true],
          ['Sábados', '2', Icons.Calendar],
          ['Domingos', '2', Icons.Calendar],
          ['Feriados', '2', Icons.Star],
          ['Semanas', '2,4', Icons.Hash],
        ].map(([l, v, IC, h], i) => (
          <div key={l} className="pane" style={{ padding:'14px 16px', borderColor: h ? 'var(--accent-border)' : 'var(--border)', background: h ? 'var(--accent-soft)' : '#fff' }}>
            <div style={{ display:'flex', alignItems:'center', gap:6, color: h ? 'var(--accent)' : 'var(--text-3)' }}>
              <IC size={12}/>
              <span style={{ fontSize:11, fontWeight:600, textTransform:'uppercase', letterSpacing:'0.04em' }}>{l}</span>
            </div>
            <div className="big-num" style={{ fontSize:24, color: h ? 'var(--accent)' : 'var(--text)', marginTop:4 }}>{v}</div>
          </div>
        ))}
      </div>

      {/* Holiday list + options */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14, flex:1, minHeight:0 }}>
        <div className="pane" style={{ padding:'18px 22px', display:'flex', flexDirection:'column', gap:12 }}>
          <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between' }}>
            <div className="label">Feriados no período</div>
            <span className="chip" style={{ background:'var(--del-soft)', color:'var(--del)' }}>2 descontados</span>
          </div>
          {[
            ['01 mai', 'Dia do Trabalho', 'Nacional', 'sex'],
            ['21 mai', 'Corpus Christi', 'Nacional', 'qui'],
          ].map(([d, n, t, w], i) => (
            <div key={i} style={{ display:'grid', gridTemplateColumns:'70px 1fr auto', alignItems:'center', gap:10, padding:'10px 12px', background:'var(--surface)', borderRadius:8 }}>
              <div className="mono big-num" style={{ fontSize:14, color:'var(--del)' }}>{d}</div>
              <div>
                <div style={{ fontSize:13, fontWeight:500 }}>{n}</div>
                <div style={{ fontSize:11, color:'var(--text-3)' }}>{t} · {w}</div>
              </div>
              <Icons.X size={12}/>
            </div>
          ))}
        </div>

        <div className="pane" style={{ padding:'18px 22px', display:'flex', flexDirection:'column', gap:10 }}>
          <div className="label">Configuração</div>
          <div style={{ display:'flex', gap:6 }}>
            {['BR', 'EUA', 'PT', 'Custom'].map((l, i) => (
              <button key={l} style={{ flex:1, padding:'7px 0', borderRadius:6, border:'1px solid var(--border-strong)', background: i===0 ? 'var(--accent)' : '#fff', color: i===0 ? '#fff' : 'var(--text-2)', fontSize:12, fontWeight: i===0 ? 600 : 500 }}>{l}</button>
            ))}
          </div>
          <div className="label" style={{ marginTop:6 }}>Estado</div>
          <button className="input-pill" style={{ background:'var(--surface)' }}>
            <Icons.Filter size={13}/>
            <span style={{ fontSize:12.5, flex:1, textAlign:'left' }}>São Paulo (SP)</span>
            <Icons.Chevron size={12}/>
          </button>
          <div className="label" style={{ marginTop:6 }}>Dias úteis</div>
          <div style={{ display:'flex', gap:4 }}>
            {['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'].map((d, i) => (
              <button key={d} style={{ flex:1, padding:'8px 0', borderRadius:6, border:'1px solid', borderColor: i<5 ? 'var(--accent)' : 'var(--border-strong)', background: i<5 ? 'var(--accent-soft)' : '#fff', color: i<5 ? 'var(--accent)' : 'var(--text-3)', fontSize:11.5, fontWeight:600 }}>{d}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// V3 — Calendar-first layout: big calendar with range, sidebar shows result
// ============================================================
function BdV3() {
  return (
    <div className="bd" style={{ height:'100%', display:'grid', gridTemplateColumns:'1fr 320px', background:'#fff' }}>
      <BdStyles />
      {/* Big calendar */}
      <div style={{ padding:'24px 28px', display:'flex', flexDirection:'column', gap:14, minWidth:0 }}>
        <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between' }}>
          <div>
            <div style={{ fontSize:18, fontWeight:600 }}>Selecione um intervalo</div>
            <div style={{ fontSize:12.5, color:'var(--text-3)', marginTop:2 }}>Arraste para definir início e fim. Feriados aparecem destacados.</div>
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <button className="btn-ghost btn-sm" style={{ padding:6 }}><Icons.Chevron size={12} style={{ transform:'rotate(180deg)' }}/></button>
            <div style={{ fontSize:14, fontWeight:600, minWidth:120, textAlign:'center' }}>Maio 2026</div>
            <button className="btn-ghost btn-sm" style={{ padding:6 }}><Icons.Chevron size={12}/></button>
            <div className="divider divider-v" style={{ height:18, margin:'0 4px' }}/>
            <button className="btn btn-sm">Hoje</button>
          </div>
        </div>

        {/* 2 months side by side */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:24, flex:1, minHeight:0 }}>
          {[
            { name:'Maio 2026', start:5, end:31, full:true },
            { name:'Junho 2026', start:1, end:5, full:false },
          ].map((m, idx) => (
            <div key={idx} style={{ display:'flex', flexDirection:'column', gap:10 }}>
              <div style={{ fontSize:12, color:'var(--text-3)', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.04em' }}>{m.name}</div>
              <Calendar start={idx===0 ? 5 : 32} end={idx===0 ? 31 : 5}/>
            </div>
          ))}
        </div>
      </div>

      {/* Sidebar */}
      <aside style={{ background:'var(--surface)', borderLeft:'1px solid var(--border)', padding:'24px 22px', display:'flex', flexDirection:'column', gap:18 }}>
        <div>
          <div className="label">Intervalo</div>
          <div style={{ display:'flex', flexDirection:'column', gap:6, marginTop:10 }}>
            <div className="input-pill" style={{ padding:'8px 12px', background:'#fff' }}>
              <span style={{ width:8, height:8, borderRadius:'50%', background:'var(--accent)' }}/>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:10.5, color:'var(--text-3)' }}>Início</div>
                <div className="mono" style={{ fontSize:13, fontWeight:600 }}>05/05/2026 · ter</div>
              </div>
            </div>
            <div className="input-pill" style={{ padding:'8px 12px', background:'#fff' }}>
              <span style={{ width:8, height:8, borderRadius:'50%', background:'var(--accent)' }}/>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:10.5, color:'var(--text-3)' }}>Fim</div>
                <div className="mono" style={{ fontSize:13, fontWeight:600 }}>05/06/2026 · sex</div>
              </div>
            </div>
          </div>
        </div>

        {/* Result card */}
        <div style={{ padding:'18px 18px', background:'var(--accent-soft)', border:'1px solid var(--accent-border)', borderRadius:'var(--radius)', textAlign:'center' }}>
          <div className="label" style={{ color:'var(--accent)' }}>Dias úteis</div>
          <div className="big-num" style={{ fontSize:64, color:'var(--accent)', lineHeight:1, marginTop:4 }}>22</div>
          <div style={{ fontSize:12, color:'var(--accent)', marginTop:6 }}>em 32 dias corridos</div>
        </div>

        <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
          <div style={{ display:'flex', justifyContent:'space-between', fontSize:12, padding:'6px 0', borderBottom:'1px dashed var(--border)' }}>
            <span style={{ color:'var(--text-3)' }}>Dias corridos</span>
            <span style={{ fontWeight:600 }}>32</span>
          </div>
          <div style={{ display:'flex', justifyContent:'space-between', fontSize:12, padding:'6px 0', borderBottom:'1px dashed var(--border)' }}>
            <span style={{ color:'var(--text-3)' }}>Sábados</span>
            <span style={{ fontWeight:600 }}>4</span>
          </div>
          <div style={{ display:'flex', justifyContent:'space-between', fontSize:12, padding:'6px 0', borderBottom:'1px dashed var(--border)' }}>
            <span style={{ color:'var(--text-3)' }}>Domingos</span>
            <span style={{ fontWeight:600 }}>4</span>
          </div>
          <div style={{ display:'flex', justifyContent:'space-between', fontSize:12, padding:'6px 0' }}>
            <span style={{ color:'var(--del)' }}>Feriados</span>
            <span style={{ fontWeight:600, color:'var(--del)' }}>2</span>
          </div>
        </div>

        <div className="label">Opções rápidas</div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:6 }}>
          {['Hoje', '+7 dias', '+30 dias', 'Este mês', 'Próx. mês', 'Trimestre'].map((l, i) => (
            <button key={l} className="btn btn-sm" style={{ justifyContent:'center', padding:'6px 0' }}>{l}</button>
          ))}
        </div>

        <div style={{ flex:1 }}/>
        <button className="btn btn-primary" style={{ justifyContent:'center' }}><Icons.Copy size={13}/> Copiar resultado</button>
      </aside>
    </div>
  );
}

// ============================================================
// V4 — "Somar dias" mode: input + visual ruler showing skipped days
// ============================================================
function BdV4() {
  return (
    <div className="bd" style={{ padding:24, height:'100%', display:'flex', flexDirection:'column', gap:14 }}>
      <BdStyles />
      <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between' }}>
        <div>
          <div style={{ fontSize:18, fontWeight:600 }}>Somar dias úteis a uma data</div>
          <div style={{ fontSize:12.5, color:'var(--text-3)', marginTop:2 }}>Útil para prazos: "20 dias úteis a partir de hoje".</div>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:6, padding:'4px', background:'var(--surface)', borderRadius:8, border:'1px solid var(--border)' }}>
          <button style={{ padding:'5px 12px', borderRadius:6, background:'#fff', color:'var(--accent)', fontWeight:600, fontSize:12 }}>Somar</button>
          <button style={{ padding:'5px 12px', borderRadius:6, color:'var(--text-3)', fontSize:12, fontWeight:500 }}>Contar</button>
          <button style={{ padding:'5px 12px', borderRadius:6, color:'var(--text-3)', fontSize:12, fontWeight:500 }}>Subtrair</button>
        </div>
      </div>

      {/* Equation row */}
      <div className="pane" style={{ padding:'24px 28px', display:'grid', gridTemplateColumns:'1.2fr auto 1fr auto 1.2fr', gap:18, alignItems:'center' }}>
        <div>
          <div className="label">Data base</div>
          <div className="input-pill" style={{ marginTop:8, background:'var(--surface)' }}>
            <Icons.Calendar size={14}/>
            <div style={{ flex:1 }}>
              <div className="big-num" style={{ fontSize:20 }}>20 mai 2026</div>
              <div style={{ fontSize:11, color:'var(--text-3)' }}>quarta-feira · hoje</div>
            </div>
          </div>
        </div>
        <div className="big-num" style={{ fontSize:34, color:'var(--text-4)' }}>+</div>
        <div>
          <div className="label">Dias úteis</div>
          <div style={{ display:'flex', alignItems:'center', gap:10, marginTop:8, padding:'8px 14px', background:'var(--accent-soft)', border:'1px solid var(--accent-border)', borderRadius:10 }}>
            <button style={{ width:24, height:24, borderRadius:6, background:'#fff', color:'var(--accent)', border:'1px solid var(--accent-border)', display:'flex', alignItems:'center', justifyContent:'center' }}><Icons.Minus size={12}/></button>
            <div className="big-num" style={{ fontSize:30, color:'var(--accent)', flex:1, textAlign:'center' }}>20</div>
            <button style={{ width:24, height:24, borderRadius:6, background:'#fff', color:'var(--accent)', border:'1px solid var(--accent-border)', display:'flex', alignItems:'center', justifyContent:'center' }}><Icons.Plus size={12}/></button>
          </div>
        </div>
        <div className="big-num" style={{ fontSize:34, color:'var(--text-4)' }}>=</div>
        <div>
          <div className="label">Resultado</div>
          <div style={{ marginTop:8, padding:'10px 14px', background:'var(--text)', borderRadius:10, color:'#fff' }}>
            <div className="big-num" style={{ fontSize:22 }}>18 jun 2026</div>
            <div style={{ fontSize:11, color:'rgba(255,255,255,0.7)' }}>quinta-feira</div>
          </div>
        </div>
      </div>

      {/* Visual day ruler */}
      <div className="pane" style={{ padding:'20px 22px', display:'flex', flexDirection:'column', gap:14, flex:1, minHeight:0 }}>
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          <div className="label">Linha do tempo</div>
          <span className="chip">20 mai → 18 jun · 30 dias corridos</span>
          <div style={{ flex:1 }}/>
          <div style={{ display:'flex', gap:10, fontSize:11.5, color:'var(--text-3)' }}>
            <span style={{ display:'flex', alignItems:'center', gap:5 }}><span style={{ width:10, height:10, borderRadius:2, background:'var(--accent)' }}/>Útil</span>
            <span style={{ display:'flex', alignItems:'center', gap:5 }}><span style={{ width:10, height:10, borderRadius:2, background:'var(--surface-2)' }}/>Fim de semana</span>
            <span style={{ display:'flex', alignItems:'center', gap:5 }}><span style={{ width:10, height:10, borderRadius:2, background:'oklch(0.58 0.20 25)' }}/>Feriado</span>
          </div>
        </div>

        {/* Ruler */}
        <div style={{ flex:1, display:'flex', flexDirection:'column', gap:14, justifyContent:'center' }}>
          <div style={{ display:'flex', gap:3 }}>
            {Array.from({ length: 30 }).map((_, i) => {
              const dayOfWeek = (i + 2) % 7; // start Wed
              const isWeekend = dayOfWeek === 4 || dayOfWeek === 5;
              const isHoliday = i === 1; // Corpus Christi 21 mai
              let bg = 'var(--accent)';
              if (isHoliday) bg = 'oklch(0.58 0.20 25)';
              else if (isWeekend) bg = 'var(--surface-2)';
              return (
                <div key={i} style={{ flex:1, height:50, borderRadius:4, background: bg, position:'relative' }}>
                  {(i === 0 || i === 29) && (
                    <div style={{ position:'absolute', top:-22, left:'50%', transform:'translateX(-50%)', fontSize:10.5, fontWeight:700, color:'var(--text)' }}>
                      {i === 0 ? '20 mai' : '18 jun'}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          {/* numbered axis */}
          <div style={{ display:'flex', gap:3 }}>
            {Array.from({ length: 30 }).map((_, i) => (
              <div key={i} style={{ flex:1, textAlign:'center', fontSize:9, color:'var(--text-4)' }}>
                {i % 5 === 0 ? i + 1 : ''}
              </div>
            ))}
          </div>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:10 }}>
          {[
            ['Início', '20 mai · qua', 'var(--text-3)'],
            ['Fim', '18 jun · qui', 'var(--accent)'],
            ['Pulados', '10 dias', 'var(--text-3)'],
            ['Feriados no caminho', '1 (Corpus Christi)', 'var(--del)'],
          ].map(([l, v, c], i) => (
            <div key={i} style={{ padding:'10px 12px', background:'var(--surface)', borderRadius:8 }}>
              <div style={{ fontSize:11, color:'var(--text-3)' }}>{l}</div>
              <div style={{ fontSize:13, fontWeight:600, color:c, marginTop:2 }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { BdV1, BdV2, BdV3, BdV4 });
