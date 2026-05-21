/* eslint-disable */
// 4 variations of a work-hours calculator. Light theme, Inter.

function WhStyles() {
  return (
    <style>{`
      .wh { font-family: var(--font); color: var(--text); background: var(--bg); }
      .wh .pane { background:#fff; border:1px solid var(--border); border-radius:var(--radius); }
      .wh .big-num { font-variant-numeric: tabular-nums; font-weight: 700; letter-spacing:-0.04em; }
      .wh .time-input {
        display:flex; align-items:center; gap:6px;
        padding:8px 12px; border:1px solid var(--border-strong); border-radius:8px; background:#fff;
      }
      .wh .time-input input {
        font-family: var(--mono); font-size:16px; font-weight:600;
        border:none; outline:none; width:34px; text-align:center; color:var(--text);
        background:transparent;
      }
      .wh .time-input .sep { color: var(--text-4); font-weight:600; }
    `}</style>
  );
}

function TimeBox({ h, m, label, color = 'var(--text-3)' }) {
  return (
    <div>
      <div style={{ fontSize:10.5, color, textTransform:'uppercase', letterSpacing:'0.04em', fontWeight:600, marginBottom:6 }}>{label}</div>
      <div className="time-input">
        <Icons.Clock size={13}/>
        <input defaultValue={h}/>
        <span className="sep">:</span>
        <input defaultValue={m}/>
      </div>
    </div>
  );
}

// ============================================================
// V1 — Daily entry: in / out / break + total row, plus week summary
// ============================================================
function WhV1() {
  const week = [
    { day:'Seg', date:'19 mai', in1:'08:00', out1:'12:00', in2:'13:00', out2:'17:30', total:'08h 30min', extra:'+0h 30' },
    { day:'Ter', date:'20 mai', in1:'08:12', out1:'12:08', in2:'13:00', out2:'17:48', total:'08h 44min', extra:'+0h 44', active:true },
    { day:'Qua', date:'21 mai', in1:'—',     out1:'—',     in2:'—',     out2:'—',     total:'feriado',    extra:'' },
    { day:'Qui', date:'22 mai', in1:'08:05', out1:'12:00', in2:'13:00', out2:'17:00', total:'07h 55min', extra:'−0h 05' },
    { day:'Sex', date:'23 mai', in1:'—',     out1:'—',     in2:'—',     out2:'—',     total:'—',         extra:'' },
  ];
  return (
    <div className="wh" style={{ padding:24, height:'100%', display:'flex', flexDirection:'column', gap:14 }}>
      <WhStyles />
      <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between' }}>
        <div>
          <div style={{ fontSize:18, fontWeight:600 }}>Cálculo de horas trabalhadas</div>
          <div style={{ fontSize:12.5, color:'var(--text-3)', marginTop:2 }}>Registre entradas e saídas. Banco de horas calculado automaticamente.</div>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          <span className="chip">Jornada: 8h/dia · 40h/semana</span>
          <button className="btn"><Icons.Settings size={13}/></button>
        </div>
      </div>

      {/* Daily entry */}
      <div className="pane" style={{ padding:'22px 24px' }}>
        <div style={{ display:'flex', alignItems:'baseline', gap:10, marginBottom:14 }}>
          <Icons.Calendar size={14}/>
          <div style={{ fontSize:14, fontWeight:600 }}>Hoje · terça, 20 mai 2026</div>
          <span className="chip chip-accent">Em andamento</span>
          <div style={{ flex:1 }}/>
          <button className="btn-ghost btn-sm" style={{ color:'var(--text-3)' }}>Limpar</button>
          <button className="btn btn-sm"><Icons.Plus size={11}/> Novo intervalo</button>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'auto auto auto auto auto 1fr auto', gap:14, alignItems:'flex-end' }}>
          <TimeBox h="08" m="12" label="Entrada"/>
          <TimeBox h="12" m="08" label="Saída almoço"/>
          <TimeBox h="13" m="00" label="Volta almoço"/>
          <TimeBox h="17" m="48" label="Saída" color="var(--accent)"/>
          <div style={{ width:1, height:42, background:'var(--border)' }}/>
          <div style={{ display:'flex', flexDirection:'column', gap:4 }}>
            <div style={{ fontSize:10.5, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:'0.04em', fontWeight:600 }}>Total do dia</div>
            <div style={{ display:'flex', alignItems:'baseline', gap:10 }}>
              <div className="big-num" style={{ fontSize:38, color:'var(--accent)' }}>08:44</div>
              <span className="chip" style={{ background:'var(--add-soft)', color:'var(--add)' }}>+ 0h 44</span>
              <span className="chip">Almoço: 0h 52</span>
            </div>
          </div>
          <button className="btn btn-primary"><Icons.Plus size={13}/> Salvar dia</button>
        </div>
      </div>

      {/* Week table */}
      <div className="pane" style={{ flex:1, minHeight:0, display:'flex', flexDirection:'column' }}>
        <div style={{ padding:'12px 18px', borderBottom:'1px solid var(--border)', display:'flex', alignItems:'center', gap:8, background:'var(--surface)' }}>
          <div className="label">Semana 21 · 18 a 24 mai</div>
          <div style={{ flex:1 }}/>
          <span className="chip">Banco: <b style={{ color:'var(--add)' }}>+1h 09</b></span>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'80px 1fr 1fr 1fr 1fr 110px 90px', padding:'8px 18px', fontSize:11, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:'0.04em', fontWeight:600, borderBottom:'1px solid var(--border)' }}>
          <div>Dia</div>
          <div>Entrada</div>
          <div>Almoço</div>
          <div>Volta</div>
          <div>Saída</div>
          <div style={{ textAlign:'right' }}>Total</div>
          <div style={{ textAlign:'right' }}>Banco</div>
        </div>
        <div style={{ flex:1, overflow:'auto' }}>
          {week.map((d, i) => {
            const isFeriado = d.total === 'feriado';
            const isFuturo = d.total === '—';
            return (
              <div key={i} style={{
                display:'grid', gridTemplateColumns:'80px 1fr 1fr 1fr 1fr 110px 90px',
                padding:'12px 18px', alignItems:'center',
                borderBottom: i<4 ? '1px solid var(--border)' : 'none',
                background: d.active ? 'var(--accent-soft)' : 'transparent',
                opacity: isFeriado || isFuturo ? 0.6 : 1,
              }}>
                <div>
                  <div style={{ fontSize:13, fontWeight:600 }}>{d.day}</div>
                  <div style={{ fontSize:11, color:'var(--text-3)' }}>{d.date}</div>
                </div>
                <div className="mono" style={{ fontSize:13 }}>{d.in1}</div>
                <div className="mono" style={{ fontSize:13 }}>{d.out1}</div>
                <div className="mono" style={{ fontSize:13 }}>{d.in2}</div>
                <div className="mono" style={{ fontSize:13 }}>{d.out2}</div>
                <div className="big-num" style={{ fontSize:14, textAlign:'right', color: isFeriado ? 'var(--del)' : 'var(--text)' }}>{d.total}</div>
                <div style={{ textAlign:'right' }}>
                  {d.extra && (
                    <span className="chip" style={{ background: d.extra.startsWith('+') ? 'var(--add-soft)' : 'var(--del-soft)', color: d.extra.startsWith('+') ? 'var(--add)' : 'var(--del)' }}>
                      {d.extra}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ padding:'14px 18px', borderTop:'1px solid var(--border)', background:'var(--surface)', display:'grid', gridTemplateColumns:'80px 1fr 1fr 1fr 1fr 110px 90px', alignItems:'center' }}>
          <div style={{ fontSize:12, color:'var(--text-3)', fontWeight:600 }}>Total</div>
          <div style={{ gridColumn:'2 / 6', fontSize:12, color:'var(--text-3)' }}>4 dias trabalhados · 1 feriado</div>
          <div className="big-num" style={{ fontSize:16, textAlign:'right' }}>33h 13</div>
          <div style={{ textAlign:'right' }}>
            <span className="chip" style={{ background:'var(--add-soft)', color:'var(--add)' }}>+1h 09</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// V2 — Live timer running, big elapsed display + day timeline
// ============================================================
function WhV2() {
  return (
    <div className="wh" style={{ padding:24, height:'100%', display:'grid', gridTemplateColumns:'1fr 360px', gap:14, background:'var(--surface)' }}>
      <WhStyles />
      {/* Main */}
      <div style={{ display:'flex', flexDirection:'column', gap:14, minWidth:0 }}>
        {/* Live timer */}
        <div className="pane" style={{ padding:'24px 28px', display:'grid', gridTemplateColumns:'1fr auto auto', alignItems:'center', gap:18 }}>
          <div>
            <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:8 }}>
              <span style={{ width:8, height:8, borderRadius:'50%', background:'var(--add)' }}/>
              <div className="label" style={{ color:'var(--add)' }}>Trabalhando agora</div>
            </div>
            <div className="big-num" style={{ fontSize:72, lineHeight:1, color:'var(--text)' }}>
              04<span style={{ color:'var(--text-4)' }}>:</span>48<span style={{ color:'var(--text-4)', fontSize:42 }}>:32</span>
            </div>
            <div style={{ fontSize:12, color:'var(--text-3)', marginTop:8 }}>desde 13:00 · término previsto às 17:12</div>
          </div>
          <div style={{ width:1, alignSelf:'stretch', background:'var(--border)' }}/>
          <div style={{ display:'flex', gap:8 }}>
            <button className="btn"><Icons.Pause size={13}/> Pausar</button>
            <button className="btn btn-primary"><Icons.Stop size={13}/> Encerrar dia</button>
          </div>
        </div>

        {/* Day timeline */}
        <div className="pane" style={{ padding:'20px 24px', flex:1, display:'flex', flexDirection:'column', gap:14, minHeight:0 }}>
          <div style={{ display:'flex', alignItems:'baseline', gap:8 }}>
            <div className="label">Linha do dia</div>
            <span className="chip">8h objetivo · 0h 44 extras estimadas</span>
            <div style={{ flex:1 }}/>
            <div style={{ display:'flex', gap:10, fontSize:11, color:'var(--text-3)' }}>
              <span style={{ display:'flex', alignItems:'center', gap:5 }}><span style={{ width:10, height:10, background:'var(--accent)', borderRadius:2 }}/>Trabalho</span>
              <span style={{ display:'flex', alignItems:'center', gap:5 }}><span style={{ width:10, height:10, background:'var(--surface-2)', borderRadius:2 }}/>Pausa</span>
              <span style={{ display:'flex', alignItems:'center', gap:5 }}><span style={{ width:10, height:10, background:'var(--add)', borderRadius:2 }}/>Hora extra</span>
            </div>
          </div>

          {/* Timeline */}
          <div style={{ position:'relative', height:60, marginTop:8 }}>
            {/* hour ticks */}
            <div style={{ position:'absolute', left:0, right:0, top:0, height:'100%', display:'flex' }}>
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} style={{ flex:1, borderLeft: i ? '1px dashed var(--border)' : 'none' }}/>
              ))}
            </div>
            {/* labels */}
            <div style={{ position:'absolute', top:-18, left:0, right:0, display:'flex' }}>
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} style={{ flex:1, fontSize:10, color:'var(--text-4)', textAlign:'center' }}>
                  {String(7 + i).padStart(2,'0')}:00
                </div>
              ))}
            </div>
            {/* blocks */}
            <div style={{ position:'absolute', left:'8.5%', top:14, height:32, width:'33%', background:'var(--accent)', borderRadius:6, display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:11, fontWeight:600 }}>
              08:12 → 12:08
            </div>
            <div style={{ position:'absolute', left:'42%', top:14, height:32, width:'7.5%', background:'var(--surface-2)', borderRadius:6, display:'flex', alignItems:'center', justifyContent:'center', color:'var(--text-3)', fontSize:11, fontWeight:600 }}>
              0:52
            </div>
            <div style={{ position:'absolute', left:'50%', top:14, height:32, width:'33%', background:'var(--accent)', borderRadius:6, display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:11, fontWeight:600 }}>
              13:00 → agora
            </div>
            <div style={{ position:'absolute', left:'83.5%', top:14, height:32, width:'5%', background:'var(--add)', borderRadius:6, opacity:0.4, border:'1px dashed var(--add)' }}/>
            {/* now marker */}
            <div style={{ position:'absolute', left:'72%', top:0, bottom:0, width:2, background:'var(--text)' }}>
              <div style={{ position:'absolute', top:-12, left:-22, fontSize:10, fontWeight:700, padding:'2px 6px', background:'var(--text)', color:'#fff', borderRadius:4, whiteSpace:'nowrap' }}>17:48 ago</div>
            </div>
          </div>

          {/* Sessions list */}
          <div style={{ flex:1, marginTop:18, overflow:'auto' }}>
            <div className="label" style={{ marginBottom:8 }}>Sessões de hoje</div>
            {[
              ['Manhã', '08:12 → 12:08', '3h 56min', false],
              ['Almoço', '12:08 → 13:00', '0h 52min', 'break'],
              ['Tarde', '13:00 → em curso', '4h 48min', true],
            ].map(([n, t, d, status], i) => (
              <div key={i} style={{ display:'grid', gridTemplateColumns:'4px 1fr 130px 100px', gap:14, alignItems:'center', padding:'10px 0', borderBottom: i<2 ? '1px solid var(--border)' : 'none' }}>
                <div style={{ width:4, alignSelf:'stretch', background: status === 'break' ? 'var(--text-4)' : status === true ? 'var(--accent)' : 'var(--accent)', opacity: status === 'break' ? 0.5 : 1, borderRadius:2 }}/>
                <div>
                  <div style={{ fontSize:13, fontWeight:500 }}>{n}</div>
                  <div className="mono" style={{ fontSize:11.5, color:'var(--text-3)', marginTop:2 }}>{t}</div>
                </div>
                <div className="big-num" style={{ fontSize:14, color: status === true ? 'var(--accent)' : 'var(--text)' }}>{d}</div>
                <div style={{ textAlign:'right' }}>
                  {status === true && <span className="chip chip-accent">em curso</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <aside style={{ display:'flex', flexDirection:'column', gap:14 }}>
        {/* Progress ring */}
        <div className="pane" style={{ padding:'22px 22px', display:'flex', flexDirection:'column', alignItems:'center', gap:10 }}>
          <div style={{ position:'relative', width:180, height:180 }}>
            <svg viewBox="0 0 100 100" width="180" height="180">
              <circle cx="50" cy="50" r="44" fill="none" stroke="var(--surface-2)" strokeWidth="8"/>
              <circle cx="50" cy="50" r="44" fill="none" stroke="var(--accent)" strokeWidth="8"
                strokeDasharray={`${2 * Math.PI * 44 * 1.09} ${2 * Math.PI * 44}`}
                strokeLinecap="round"
                transform="rotate(-90 50 50)"/>
            </svg>
            <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center' }}>
              <div className="big-num" style={{ fontSize:32 }}>109<span style={{ fontSize:18, color:'var(--text-3)' }}>%</span></div>
              <div style={{ fontSize:11, color:'var(--text-3)' }}>do objetivo</div>
            </div>
          </div>
          <div style={{ display:'flex', justifyContent:'space-around', width:'100%', marginTop:6 }}>
            <div style={{ textAlign:'center' }}>
              <div className="big-num" style={{ fontSize:18 }}>8h 44</div>
              <div style={{ fontSize:11, color:'var(--text-3)' }}>previsto</div>
            </div>
            <div style={{ width:1, background:'var(--border)' }}/>
            <div style={{ textAlign:'center' }}>
              <div className="big-num" style={{ fontSize:18, color:'var(--add)' }}>+0h 44</div>
              <div style={{ fontSize:11, color:'var(--text-3)' }}>extras</div>
            </div>
          </div>
        </div>

        {/* Bank summary */}
        <div className="pane" style={{ padding:'18px 20px', display:'flex', flexDirection:'column', gap:8 }}>
          <div className="label">Banco de horas</div>
          <div className="big-num" style={{ fontSize:28, color:'var(--add)' }}>+ 14h 32</div>
          <div style={{ fontSize:12, color:'var(--text-3)' }}>Acumulado mai/2026 · expira em 28/06</div>
          <div style={{ display:'flex', justifyContent:'space-between', marginTop:6, fontSize:12 }}>
            <span style={{ color:'var(--text-3)' }}>Esta semana</span>
            <span style={{ color:'var(--add)', fontWeight:600 }}>+1h 09</span>
          </div>
          <div style={{ display:'flex', justifyContent:'space-between', fontSize:12 }}>
            <span style={{ color:'var(--text-3)' }}>Semana passada</span>
            <span style={{ color:'var(--add)', fontWeight:600 }}>+2h 18</span>
          </div>
        </div>
      </aside>
    </div>
  );
}

// ============================================================
// V3 — Simple "calc" mode: from→to→break = result
// ============================================================
function WhV3() {
  return (
    <div className="wh" style={{ padding:32, height:'100%', display:'flex', flexDirection:'column', gap:18, justifyContent:'center' }}>
      <WhStyles />
      <div style={{ maxWidth: 1080, width:'100%', margin:'0 auto', display:'flex', flexDirection:'column', gap:18 }}>
        <div style={{ textAlign:'center' }}>
          <div style={{ fontSize:22, fontWeight:700, letterSpacing:'-0.02em' }}>Quanto tempo eu trabalhei hoje?</div>
          <div style={{ fontSize:13, color:'var(--text-3)', marginTop:4 }}>Informe entrada, saída e pausas. O resto calculamos.</div>
        </div>

        {/* Equation */}
        <div className="pane" style={{ padding:'30px 36px', display:'grid', gridTemplateColumns:'1fr auto 1fr auto 1fr auto 1.2fr', gap:18, alignItems:'flex-end' }}>
          <div>
            <div style={{ fontSize:11, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:'0.04em', fontWeight:600, marginBottom:6 }}>Entrada</div>
            <div style={{ display:'flex', alignItems:'baseline', gap:4 }}>
              <span className="big-num" style={{ fontSize:54 }}>08</span>
              <span style={{ fontSize:42, color:'var(--text-4)', fontWeight:600 }}>:</span>
              <span className="big-num" style={{ fontSize:54, color:'var(--text-3)' }}>12</span>
            </div>
          </div>
          <div style={{ paddingBottom:14, color:'var(--text-4)' }} className="big-num">→</div>
          <div>
            <div style={{ fontSize:11, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:'0.04em', fontWeight:600, marginBottom:6 }}>Saída</div>
            <div style={{ display:'flex', alignItems:'baseline', gap:4 }}>
              <span className="big-num" style={{ fontSize:54 }}>17</span>
              <span style={{ fontSize:42, color:'var(--text-4)', fontWeight:600 }}>:</span>
              <span className="big-num" style={{ fontSize:54, color:'var(--text-3)' }}>48</span>
            </div>
          </div>
          <div style={{ paddingBottom:14, color:'var(--text-4)' }} className="big-num">−</div>
          <div>
            <div style={{ fontSize:11, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:'0.04em', fontWeight:600, marginBottom:6 }}>Pausa</div>
            <div style={{ display:'flex', alignItems:'baseline', gap:4 }}>
              <span className="big-num" style={{ fontSize:54 }}>00</span>
              <span style={{ fontSize:42, color:'var(--text-4)', fontWeight:600 }}>:</span>
              <span className="big-num" style={{ fontSize:54, color:'var(--text-3)' }}>52</span>
            </div>
          </div>
          <div style={{ paddingBottom:14, color:'var(--text-4)' }} className="big-num">=</div>
          <div style={{ padding:'20px 24px', background:'var(--accent)', borderRadius:14, color:'#fff' }}>
            <div style={{ fontSize:11, opacity:0.8, textTransform:'uppercase', letterSpacing:'0.04em', fontWeight:600 }}>Trabalhado</div>
            <div style={{ display:'flex', alignItems:'baseline', gap:4, marginTop:2 }}>
              <span className="big-num" style={{ fontSize:54 }}>08</span>
              <span style={{ fontSize:32, opacity:0.7, fontWeight:600 }}>h</span>
              <span className="big-num" style={{ fontSize:54, marginLeft:6 }}>44</span>
              <span style={{ fontSize:32, opacity:0.7, fontWeight:600 }}>min</span>
            </div>
          </div>
        </div>

        {/* Quick break presets */}
        <div style={{ display:'flex', alignItems:'center', gap:8, justifyContent:'center', flexWrap:'wrap' }}>
          <span style={{ fontSize:12, color:'var(--text-3)' }}>Pausa:</span>
          {['Sem pausa', '15 min', '30 min', '45 min', '1 hora', '1h 30', '2 horas'].map((l, i) => (
            <button key={l} style={{ padding:'6px 14px', borderRadius:999, background: i===4 ? 'var(--text)' : '#fff', color: i===4 ? '#fff' : 'var(--text-2)', border:'1px solid', borderColor: i===4 ? 'var(--text)' : 'var(--border)', fontSize:12, fontWeight:500 }}>{l}</button>
          ))}
        </div>

        {/* Conversions */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(5, 1fr)', gap:1, background:'var(--border)', border:'1px solid var(--border)', borderRadius:'var(--radius)', overflow:'hidden' }}>
          {[
            ['Horas e min.', '8h 44min'],
            ['Minutos', '524 min'],
            ['Horas decimais', '8,73 h'],
            ['vs. jornada (8h)', '+44 min'],
            ['Próximo turno', '17:48'],
          ].map(([l, v], i) => (
            <div key={l} style={{ padding:'16px 18px', background:'#fff' }}>
              <div style={{ fontSize:10.5, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:'0.04em', fontWeight:600 }}>{l}</div>
              <div className="big-num" style={{ fontSize: i===3 ? 18 : 22, color: i===3 ? 'var(--add)' : 'var(--text)', marginTop:4 }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// V4 — Multi-day stack: cards per day in a row, week stats bar
// ============================================================
function WhV4() {
  const days = [
    { d:'Seg', date:'19', in1:'08:00', out:'17:30', break:'1h 00', total:'08h 30', extra:'+0h 30', up:true },
    { d:'Ter', date:'20', in1:'08:12', out:'17:48', break:'0h 52', total:'08h 44', extra:'+0h 44', up:true, active:true },
    { d:'Qua', date:'21', total:'Feriado', tag:'Corpus Christi', holiday:true },
    { d:'Qui', date:'22', in1:'08:05', out:'17:00', break:'1h 00', total:'07h 55', extra:'−0h 05', up:false },
    { d:'Sex', date:'23', total:'A registrar', empty:true },
  ];
  return (
    <div className="wh" style={{ padding:24, height:'100%', display:'flex', flexDirection:'column', gap:14 }}>
      <WhStyles />
      <div style={{ display:'flex', alignItems:'center', gap:14 }}>
        <div>
          <div style={{ fontSize:18, fontWeight:600 }}>Semana 21 de 2026</div>
          <div style={{ fontSize:12.5, color:'var(--text-3)', marginTop:2 }}>18 a 24 de maio · jornada 40h</div>
        </div>
        <div style={{ flex:1 }}/>
        <button className="btn btn-sm"><Icons.Chevron size={12} style={{ transform:'rotate(180deg)' }}/></button>
        <button className="btn btn-sm">Esta semana</button>
        <button className="btn btn-sm"><Icons.Chevron size={12}/></button>
      </div>

      {/* Stats bar */}
      <div className="pane" style={{ display:'grid', gridTemplateColumns:'1.5fr 1fr 1fr 1fr 1fr', overflow:'hidden' }}>
        <div style={{ padding:'18px 24px', background:'linear-gradient(180deg, var(--accent-soft), #fff)', borderRight:'1px solid var(--border)' }}>
          <div className="label">Total da semana</div>
          <div className="big-num" style={{ fontSize:36, color:'var(--accent)', marginTop:4 }}>33h 13</div>
          <div style={{ fontSize:11.5, color:'var(--text-3)', marginTop:2 }}>de 32h previstas (4 dias)</div>
        </div>
        {[
          ['Banco', '+1h 09', 'var(--add)', Icons.Plus],
          ['Pausas', '2h 52', 'var(--text)', Icons.Coffee],
          ['Médias diárias', '8h 18', 'var(--text)', Icons.Clock],
          ['Mês acumulado', '+14h 32', 'var(--add)', Icons.Briefcase],
        ].map(([l, v, c, IC], i) => (
          <div key={l} style={{ padding:'18px 20px', borderRight: i<3 ? '1px solid var(--border)' : 'none' }}>
            <div style={{ display:'flex', alignItems:'center', gap:6, color:'var(--text-3)' }}>
              <IC size={12}/>
              <div style={{ fontSize:11, fontWeight:600, textTransform:'uppercase', letterSpacing:'0.04em' }}>{l}</div>
            </div>
            <div className="big-num" style={{ fontSize:22, color:c, marginTop:4 }}>{v}</div>
          </div>
        ))}
      </div>

      {/* Day cards row */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(5, 1fr)', gap:10, flex:1, minHeight:0 }}>
        {days.map((d, i) => {
          if (d.holiday) {
            return (
              <div key={i} className="pane" style={{ padding:'16px 18px', display:'flex', flexDirection:'column', justifyContent:'space-between', background:'var(--surface)' }}>
                <div style={{ display:'flex', justifyContent:'space-between' }}>
                  <div>
                    <div style={{ fontSize:13, fontWeight:600 }}>{d.d}</div>
                    <div style={{ fontSize:11, color:'var(--text-3)' }}>{d.date} mai</div>
                  </div>
                  <Icons.Star size={14}/>
                </div>
                <div>
                  <div style={{ fontSize:14, fontWeight:600, color:'var(--del)', marginTop:'auto' }}>Feriado</div>
                  <div style={{ fontSize:11, color:'var(--text-3)' }}>{d.tag}</div>
                </div>
                <div style={{ fontSize:11, color:'var(--text-4)' }}>—</div>
              </div>
            );
          }
          if (d.empty) {
            return (
              <div key={i} className="pane" style={{ padding:'16px 18px', display:'flex', flexDirection:'column', justifyContent:'space-between', borderStyle:'dashed', background:'transparent' }}>
                <div>
                  <div style={{ fontSize:13, fontWeight:600 }}>{d.d}</div>
                  <div style={{ fontSize:11, color:'var(--text-3)' }}>{d.date} mai</div>
                </div>
                <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center' }}>
                  <button className="btn btn-sm" style={{ padding:'8px 12px' }}><Icons.Plus size={11}/> Registrar</button>
                </div>
                <div style={{ fontSize:11, color:'var(--text-4)', textAlign:'center' }}>a registrar</div>
              </div>
            );
          }
          return (
            <div key={i} className="pane" style={{
              padding:'16px 18px',
              display:'flex', flexDirection:'column', gap:10,
              border: d.active ? '1.5px solid var(--accent)' : '1px solid var(--border)',
              boxShadow: d.active ? '0 0 0 4px var(--accent-soft)' : 'none',
            }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline' }}>
                <div>
                  <div style={{ fontSize:13, fontWeight:600 }}>{d.d}</div>
                  <div style={{ fontSize:11, color:'var(--text-3)' }}>{d.date} mai</div>
                </div>
                {d.active && <span className="chip chip-accent">hoje</span>}
              </div>

              {/* Visual day bar */}
              <div style={{ display:'flex', height:6, borderRadius:3, overflow:'hidden', background:'var(--surface-2)' }}>
                <div style={{ flex:4, background:'var(--accent)' }}/>
                <div style={{ flex:1, background:'transparent' }}/>
                <div style={{ flex: d.up === true && d.total === '08h 44' ? 4.8 : d.total === '07h 55' ? 4 : 4.5, background:'var(--accent)' }}/>
                {d.up && <div style={{ flex:0.4, background:'var(--add)' }}/>}
              </div>

              {/* Times */}
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:11.5 }}>
                <span style={{ color:'var(--text-3)' }}>Entrada</span>
                <span className="mono" style={{ fontWeight:600 }}>{d.in1}</span>
              </div>
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:11.5 }}>
                <span style={{ color:'var(--text-3)' }}>Saída</span>
                <span className="mono" style={{ fontWeight:600 }}>{d.out}</span>
              </div>
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:11.5 }}>
                <span style={{ color:'var(--text-3)' }}>Pausa</span>
                <span className="mono" style={{ fontWeight:600 }}>{d.break}</span>
              </div>

              <div style={{ marginTop:'auto', paddingTop:8, borderTop:'1px dashed var(--border)', display:'flex', alignItems:'baseline', justifyContent:'space-between' }}>
                <div className="big-num" style={{ fontSize:20 }}>{d.total}</div>
                <span className="chip" style={{ background: d.up ? 'var(--add-soft)' : 'var(--del-soft)', color: d.up ? 'var(--add)' : 'var(--del)' }}>{d.extra}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

Object.assign(window, { WhV1, WhV2, WhV3, WhV4 });
