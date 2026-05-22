/* eslint-disable */
// 4 variations of a timestamp converter (Unix ↔ human date).

function TsStyles() {
  return (
    <style>{`
      .ts { font-family: var(--font); color: var(--text); background: var(--bg); }
      .ts .pane { background:#fff; border:1px solid var(--border); border-radius:var(--radius); }
      .ts .seg-btn {
        padding:6px 12px; font-size:12px; font-weight:500;
        border-radius:6px; color:var(--text-2); background:transparent;
      }
      .ts .seg-btn.on { background:#fff; color:var(--text); box-shadow:var(--shadow-sm); font-weight:600; }
      .ts .num-card { display:flex; flex-direction:column; gap:4px; padding:14px 16px; }
      .ts .num-card .num { font-family:var(--mono); font-size:26px; font-weight:700; letter-spacing:-0.02em; color:var(--text); }
      .ts .num-card .lbl { font-size:10.5px; font-weight:600; letter-spacing:0.06em; text-transform:uppercase; color:var(--text-3); }
      .ts .out-row {
        display:flex; align-items:center; gap:14px; padding:12px 16px;
        border:1px solid var(--border); border-radius:8px; background:#fff;
      }
      .ts .out-row + .out-row { margin-top:8px; }
      .ts .out-row .key { font-size:10.5px; font-weight:600; letter-spacing:0.06em; text-transform:uppercase; color:var(--text-3); min-width:90px; }
      .ts .out-row .val { font-family:var(--mono); font-size:13.5px; color:var(--text); flex:1; }
      .ts .out-row .act { color:var(--text-3); }
    `}</style>
  );
}

const NOW = { ms: 1737543600000, sec: 1737543600 };
const ISO = '2025-01-22T11:00:00.000Z';
const HUMAN_BR = '22 de janeiro de 2025, 08:00:00 BRT';
const HUMAN_UTC = 'quarta-feira, 22 jan 2025, 11:00:00 UTC';
const RFC = 'Wed, 22 Jan 2025 11:00:00 GMT';

// ============================================================
// V1 — Big input + many formatted outputs (most common pattern)
// ============================================================
function TsV1() {
  const outs = [
    { k: 'ISO 8601',     v: ISO,                                     hint: 'padrão recomendado em APIs' },
    { k: 'Unix · seg',   v: '1737543600',                            hint: 'usado em JWT, banco' },
    { k: 'Unix · ms',    v: '1737543600000',                         hint: 'JavaScript Date.now()' },
    { k: 'RFC 2822',     v: RFC,                                     hint: 'cabeçalhos HTTP, e-mail' },
    { k: 'Local · BR',   v: HUMAN_BR,                                hint: 'America/Sao_Paulo · UTC-3' },
    { k: 'Local · UTC',  v: HUMAN_UTC,                               hint: 'horário universal' },
    { k: 'Relativo',     v: 'há 3 horas e 12 minutos',                hint: 'comparado a agora' },
    { k: 'SQL',          v: '2025-01-22 11:00:00',                   hint: 'DATETIME/TIMESTAMP' },
  ];
  return (
    <div className="ts" style={{ padding:24, height:'100%', display:'flex', flexDirection:'column', gap:14 }}>
      <TsStyles />
      <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between' }}>
        <div>
          <div style={{ fontSize:18, fontWeight:600, letterSpacing:'-0.01em' }}>Conversor de timestamp</div>
          <div style={{ fontSize:12.5, color:'var(--text-3)', marginTop:2 }}>Cole um Unix timestamp ou data — vemos todos os formatos comuns simultaneamente.</div>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <span className="chip"><span style={{ width:6, height:6, borderRadius:'50%', background:'var(--add)' }}/>America/Sao_Paulo · UTC-3</span>
          <button className="btn"><Icons.Clock size={13}/> Agora</button>
        </div>
      </div>

      {/* Big input */}
      <div className="pane" style={{ padding:'18px 20px', display:'flex', flexDirection:'column', gap:12 }}>
        <div style={{ display:'flex', alignItems:'center', gap:14 }}>
          <div style={{ display:'flex', padding:3, background:'var(--surface-2)', borderRadius:8 }}>
            <button className="seg-btn on">Auto-detectar</button>
            <button className="seg-btn">Unix seg</button>
            <button className="seg-btn">Unix ms</button>
            <button className="seg-btn">ISO/RFC</button>
          </div>
          <div className="divider divider-v" style={{ height:22 }}/>
          <span className="label">Fuso de saída</span>
          <span className="chip chip-accent">America/Sao_Paulo</span>
        </div>
        <div style={{ padding:'18px 20px', border:'1.5px solid var(--accent)', borderRadius:10, background:'var(--accent-soft)' }}>
          <div className="label" style={{ marginBottom:4 }}>Entrada</div>
          <div className="mono" style={{ fontSize:30, fontWeight:700, color:'var(--text)', letterSpacing:'-0.01em' }}>
            1737543600<span style={{ background:'var(--accent)', width:2, height:24, display:'inline-block', verticalAlign:'middle', marginLeft:2 }}/>
          </div>
          <div style={{ fontSize:12, color:'var(--accent)', marginTop:6, display:'flex', alignItems:'center', gap:6 }}>
            <Icons.Check size={11}/> Detectado: Unix timestamp em segundos · janeiro de 2025
          </div>
        </div>
      </div>

      {/* Outputs grid */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8, flex:1, minHeight:0, overflow:'auto' }}>
        {outs.map(o => (
          <div key={o.k} className="out-row" style={{ margin:0 }}>
            <div className="key">{o.k}</div>
            <div style={{ flex:1, minWidth:0 }}>
              <div className="val" style={{ overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{o.v}</div>
              <div style={{ fontSize:11, color:'var(--text-3)', marginTop:2 }}>{o.hint}</div>
            </div>
            <button className="act"><Icons.Copy size={13}/></button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// V2 — Bidirectional split (Unix ↔ Date)
// ============================================================
function TsV2() {
  return (
    <div className="ts" style={{ height:'100%', display:'flex', flexDirection:'column' }}>
      <TsStyles />
      <header style={{ padding:'20px 28px', borderBottom:'1px solid var(--border)', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <div>
          <div style={{ fontSize:18, fontWeight:600, letterSpacing:'-0.01em' }}>Unix ↔ Data humana</div>
          <div style={{ fontSize:12.5, color:'var(--text-3)', marginTop:2 }}>Edição bidirecional · qualquer lado atualiza o outro em tempo real.</div>
        </div>
        <div style={{ display:'flex', gap:8 }}>
          <button className="btn"><Icons.ArrowLeftRight size={13}/> Trocar lados</button>
          <button className="btn"><Icons.Clock size={13}/> Agora</button>
        </div>
      </header>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 80px 1fr', flex:1, minHeight:0 }}>
        {/* LEFT — Unix */}
        <div style={{ padding:'24px 28px', display:'flex', flexDirection:'column', gap:18, background:'var(--surface)' }}>
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <Icons.Hash size={15}/>
            <div style={{ fontWeight:600 }}>Unix timestamp</div>
          </div>
          <div style={{ display:'flex', padding:3, background:'#fff', borderRadius:8, border:'1px solid var(--border)', alignSelf:'flex-start' }}>
            <button className="seg-btn on">Segundos</button>
            <button className="seg-btn">Milissegundos</button>
            <button className="seg-btn">Microsegundos</button>
          </div>
          <div className="pane" style={{ padding:'22px 24px' }}>
            <div className="label" style={{ marginBottom:8 }}>Valor</div>
            <div className="mono" style={{ fontSize:34, fontWeight:700, color:'var(--text)', letterSpacing:'-0.01em' }}>
              1 737 543 600
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:10, marginTop:14 }}>
              <button className="btn btn-sm"><Icons.Minus size={11}/> -1d</button>
              <button className="btn btn-sm"><Icons.Minus size={11}/> -1h</button>
              <button className="btn btn-sm"><Icons.Plus size={11}/> +1h</button>
              <button className="btn btn-sm"><Icons.Plus size={11}/> +1d</button>
            </div>
          </div>
          <div className="pane" style={{ padding:'14px 18px' }}>
            <div className="label" style={{ marginBottom:8 }}>Representações</div>
            {[['Decimal', '1737543600'], ['Hexadecimal', '0x67912C30'], ['Octal', '0o14744226060'], ['Binário (32-bit)', '01100111 10010001 ...']].map(([k, v]) => (
              <div key={k} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'5px 0' }}>
                <span style={{ fontSize:11.5, color:'var(--text-3)' }}>{k}</span>
                <span className="mono" style={{ fontSize:12, color:'var(--text-2)' }}>{v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Divider with arrows */}
        <div style={{ borderLeft:'1px solid var(--border)', borderRight:'1px solid var(--border)', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:14, background:'var(--surface)' }}>
          <div style={{ width:36, height:36, borderRadius:'50%', background:'#fff', border:'1px solid var(--border-strong)', display:'flex', alignItems:'center', justifyContent:'center' }}>
            <Icons.ArrowRight size={14}/>
          </div>
          <div className="label" style={{ fontSize:10 }}>BIDIRECIONAL</div>
          <div style={{ width:36, height:36, borderRadius:'50%', background:'#fff', border:'1px solid var(--border-strong)', display:'flex', alignItems:'center', justifyContent:'center', transform:'scaleX(-1)' }}>
            <Icons.ArrowRight size={14}/>
          </div>
        </div>

        {/* RIGHT — Date */}
        <div style={{ padding:'24px 28px', display:'flex', flexDirection:'column', gap:18 }}>
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <Icons.Calendar size={15}/>
            <div style={{ fontWeight:600 }}>Data humana</div>
            <div style={{ flex:1 }}/>
            <span className="chip chip-accent">America/Sao_Paulo</span>
          </div>
          <div className="pane" style={{ padding:'18px 20px' }}>
            <div className="label" style={{ marginBottom:10 }}>Data e hora · local</div>
            <div style={{ display:'grid', gridTemplateColumns:'70px 70px 80px 1px 60px 60px 60px', gap:6, alignItems:'center' }}>
              {[['22', 'dia'], ['01', 'mês'], ['2025', 'ano']].map(([v, l]) => (
                <div key={l} style={{ padding:'8px 10px', border:'1px solid var(--border-strong)', borderRadius:6, background:'#fff', textAlign:'center' }}>
                  <div className="mono" style={{ fontSize:18, fontWeight:700 }}>{v}</div>
                  <div style={{ fontSize:9.5, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:'0.05em' }}>{l}</div>
                </div>
              ))}
              <div style={{ width:1, height:32, background:'var(--border)' }}/>
              {[['08', 'hh'], ['00', 'mm'], ['00', 'ss']].map(([v, l]) => (
                <div key={l} style={{ padding:'8px 10px', border:'1px solid var(--border-strong)', borderRadius:6, background:'#fff', textAlign:'center' }}>
                  <div className="mono" style={{ fontSize:18, fontWeight:700, color:'var(--accent)' }}>{v}</div>
                  <div style={{ fontSize:9.5, color:'var(--text-3)', textTransform:'uppercase', letterSpacing:'0.05em' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="pane" style={{ padding:'14px 18px', display:'flex', flexDirection:'column', gap:8 }}>
            <div className="label">Formato natural</div>
            <div style={{ fontSize:15, fontWeight:600, color:'var(--text)' }}>{HUMAN_BR}</div>
            <div style={{ fontSize:12.5, color:'var(--text-3)' }}>Quarta-feira · semana 4 de 2025 · dia 22 do ano</div>
          </div>
          <div className="pane" style={{ padding:'14px 18px' }}>
            <div className="label" style={{ marginBottom:8 }}>Outros formatos</div>
            {[['ISO 8601', ISO], ['RFC 2822', RFC], ['SQL', '2025-01-22 11:00:00']].map(([k, v]) => (
              <div key={k} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'5px 0' }}>
                <span style={{ fontSize:11.5, color:'var(--text-3)' }}>{k}</span>
                <span className="mono" style={{ fontSize:12, color:'var(--text-2)' }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// V3 — Timezone grid (same instant in many zones)
// ============================================================
function TsV3() {
  const zones = [
    { city: 'São Paulo',    tz: 'America/Sao_Paulo',     off: '-03:00', time: '08:00', date: '22 jan', flag: '🇧🇷' },
    { city: 'Lisboa',       tz: 'Europe/Lisbon',         off: '+00:00', time: '11:00', date: '22 jan', flag: '🇵🇹' },
    { city: 'Londres',      tz: 'Europe/London',         off: '+00:00', time: '11:00', date: '22 jan', flag: '🇬🇧' },
    { city: 'Berlim',       tz: 'Europe/Berlin',         off: '+01:00', time: '12:00', date: '22 jan', flag: '🇩🇪' },
    { city: 'Nova York',    tz: 'America/New_York',      off: '-05:00', time: '06:00', date: '22 jan', flag: '🇺🇸' },
    { city: 'São Francisco',tz: 'America/Los_Angeles',   off: '-08:00', time: '03:00', date: '22 jan', flag: '🇺🇸' },
    { city: 'Buenos Aires', tz: 'America/Argentina/BA',  off: '-03:00', time: '08:00', date: '22 jan', flag: '🇦🇷' },
    { city: 'Tóquio',       tz: 'Asia/Tokyo',            off: '+09:00', time: '20:00', date: '22 jan', flag: '🇯🇵' },
    { city: 'Singapura',    tz: 'Asia/Singapore',        off: '+08:00', time: '19:00', date: '22 jan', flag: '🇸🇬' },
    { city: 'Dubai',        tz: 'Asia/Dubai',            off: '+04:00', time: '15:00', date: '22 jan', flag: '🇦🇪' },
    { city: 'Sydney',       tz: 'Australia/Sydney',      off: '+11:00', time: '22:00', date: '22 jan', flag: '🇦🇺' },
    { city: 'Auckland',     tz: 'Pacific/Auckland',      off: '+13:00', time: '00:00', date: '23 jan', flag: '🇳🇿' },
  ];
  return (
    <div className="ts" style={{ padding:24, height:'100%', display:'flex', flexDirection:'column', gap:14 }}>
      <TsStyles />
      <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between' }}>
        <div>
          <div style={{ fontSize:18, fontWeight:600, letterSpacing:'-0.01em' }}>O mesmo instante, em todos os lugares</div>
          <div style={{ fontSize:12.5, color:'var(--text-3)', marginTop:2 }}>Compare horários simultaneamente. Útil para agendar reuniões globais e ler logs distribuídos.</div>
        </div>
        <button className="btn"><Icons.Plus size={13}/> Adicionar fuso</button>
      </div>

      {/* Master instant */}
      <div className="pane" style={{ padding:'20px 24px', display:'grid', gridTemplateColumns:'auto 1fr auto', gap:24, alignItems:'center' }}>
        <div>
          <div className="label" style={{ marginBottom:4 }}>Instante de referência</div>
          <div className="mono" style={{ fontSize:24, fontWeight:700, letterSpacing:'-0.01em' }}>1 737 543 600</div>
          <div style={{ fontSize:11.5, color:'var(--text-3)', marginTop:2 }}>Unix em segundos · 22 jan 2025, 11:00 UTC</div>
        </div>
        <div style={{ position:'relative', height:32, background:'linear-gradient(90deg, #1e1b4b 0%, #312e81 8%, #4338ca 20%, #f59e0b 45%, #f97316 50%, #ef4444 55%, #7c3aed 75%, #1e1b4b 100%)', borderRadius:6, overflow:'hidden' }}>
          {[0, 6, 12, 18, 24].map(h => (
            <div key={h} style={{ position:'absolute', left:`${h / 24 * 100}%`, top:0, bottom:0, width:1, background:'rgba(255,255,255,0.25)' }}>
              <span style={{ position:'absolute', top:'50%', left:4, transform:'translateY(-50%)', fontSize:10.5, color:'rgba(255,255,255,0.85)', fontFamily:'var(--mono)' }}>{String(h).padStart(2, '0')}h</span>
            </div>
          ))}
          <div style={{ position:'absolute', left:'45.8%', top:-4, bottom:-4, width:2, background:'#fff', boxShadow:'0 0 0 1px rgba(0,0,0,0.4)' }}/>
        </div>
        <span className="chip chip-accent" style={{ fontSize:11.5 }}>↑ UTC 11:00</span>
      </div>

      {/* Zone grid */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:10, flex:1, minHeight:0, overflow:'auto' }}>
        {zones.map((z, i) => {
          const isHome = z.tz === 'America/Sao_Paulo';
          const isWork = +z.time.slice(0, 2) >= 8 && +z.time.slice(0, 2) < 18 && z.date === '22 jan';
          return (
            <div key={z.tz} className="pane" style={{
              padding:'14px 16px', display:'flex', flexDirection:'column', gap:6,
              borderColor: isHome ? 'var(--accent)' : 'var(--border)',
              boxShadow: isHome ? '0 0 0 3px var(--accent-soft)' : 'none',
            }}>
              <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                <span style={{ fontSize:18 }}>{z.flag}</span>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:13, fontWeight:600, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{z.city}</div>
                  <div style={{ fontSize:10.5, color:'var(--text-3)', fontFamily:'var(--mono)' }}>{z.tz}</div>
                </div>
                <span style={{ fontSize:10.5, color:'var(--text-3)', fontFamily:'var(--mono)', fontWeight:600 }}>UTC{z.off}</span>
              </div>
              <div style={{ display:'flex', alignItems:'baseline', gap:8, marginTop:4 }}>
                <div className="mono" style={{ fontSize:24, fontWeight:700, letterSpacing:'-0.02em' }}>{z.time}</div>
                <div style={{ fontSize:11.5, color:'var(--text-3)' }}>{z.date}</div>
              </div>
              <div style={{ display:'flex', alignItems:'center', gap:6 }}>
                <span style={{
                  width:6, height:6, borderRadius:'50%',
                  background: isWork ? 'var(--add)' : 'var(--text-4)',
                }}/>
                <span style={{ fontSize:11, color: isWork ? 'var(--add)' : 'var(--text-3)' }}>
                  {isWork ? 'Horário comercial' : 'Fora do horário'}
                </span>
                {isHome && <span style={{ fontSize:10, color:'var(--accent)', fontWeight:600, marginLeft:'auto' }}>SEU FUSO</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================
// V4 — Live clock + presets + history
// ============================================================
function TsV4() {
  return (
    <div className="ts" style={{ padding:24, height:'100%', display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:14 }}>
      <TsStyles />
      {/* LEFT — live clock + presets */}
      <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
        <div className="pane" style={{ padding:'24px 28px', position:'relative', overflow:'hidden', background:'linear-gradient(135deg, #0f0f12 0%, #1f1f24 100%)', color:'#fff', border:'none' }}>
          <div style={{ position:'absolute', inset:0, background:'radial-gradient(circle at 80% 20%, oklch(0.55 0.18 252 / 0.4) 0%, transparent 50%)' }}/>
          <div style={{ position:'relative' }}>
            <div style={{ display:'flex', alignItems:'center', gap:8 }}>
              <span style={{ width:8, height:8, borderRadius:'50%', background:'#22c55e', boxShadow:'0 0 8px #22c55e' }}/>
              <span style={{ fontSize:11, fontWeight:600, letterSpacing:'0.08em', textTransform:'uppercase', color:'rgba(255,255,255,0.7)' }}>Agora · ao vivo</span>
            </div>
            <div className="mono" style={{ fontSize:54, fontWeight:700, letterSpacing:'-0.03em', marginTop:4, lineHeight:1 }}>
              1 737 543 612
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:14, marginTop:14, fontFamily:'var(--mono)', fontSize:13, color:'rgba(255,255,255,0.85)' }}>
              <span>2025-01-22T11:00:12Z</span>
              <span style={{ opacity:0.5 }}>·</span>
              <span>quarta · 08:00:12 BRT</span>
            </div>
            <div style={{ display:'flex', gap:8, marginTop:18 }}>
              <button className="btn" style={{ background:'rgba(255,255,255,0.15)', borderColor:'rgba(255,255,255,0.2)', color:'#fff' }}><Icons.Pause size={11}/> Pausar</button>
              <button className="btn" style={{ background:'rgba(255,255,255,0.15)', borderColor:'rgba(255,255,255,0.2)', color:'#fff' }}><Icons.Copy size={13}/> Copiar agora</button>
            </div>
          </div>
        </div>

        {/* Presets */}
        <div className="pane" style={{ padding:'16px 20px', flex:1, display:'flex', flexDirection:'column', gap:10 }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
            <div className="label">Presets úteis</div>
            <Icons.Bolt size={12}/>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
            {[
              ['Início do dia',       '2025-01-22 00:00:00', '1737504000'],
              ['Início da semana',    'segunda · 20 jan',     '1737331200'],
              ['Início do mês',       '01 jan 2025',          '1735689600'],
              ['Início do ano',       '01 jan 2025',          '1735689600'],
              ['Há 1 hora',           '07:00:00 BRT',         '1737540000'],
              ['Em 1 hora',           '09:00:00 BRT',         '1737547200'],
              ['Há 24 horas',         '21 jan, 08:00',        '1737457200'],
              ['Em 7 dias',           '29 jan, 08:00',        '1738148400'],
            ].map(([title, desc, ts]) => (
              <button key={title} style={{
                padding:'10px 12px', border:'1px solid var(--border)',
                borderRadius:8, background:'var(--surface)', textAlign:'left',
                display:'flex', flexDirection:'column', gap:2,
              }}>
                <div style={{ fontSize:12, fontWeight:600, color:'var(--text)' }}>{title}</div>
                <div style={{ fontSize:11, color:'var(--text-3)' }}>{desc}</div>
                <div className="mono" style={{ fontSize:10.5, color:'var(--accent)', marginTop:2 }}>{ts}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT — quick input + history */}
      <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
        <div className="pane" style={{ padding:'16px 20px' }}>
          <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between', marginBottom:10 }}>
            <div className="label">Conversão rápida</div>
            <span className="chip" style={{ fontSize:10.5 }}>cmd ↵</span>
          </div>
          <div style={{ padding:'10px 12px', border:'1.5px solid var(--accent)', borderRadius:8, background:'var(--accent-soft)', display:'flex', alignItems:'center', gap:10 }}>
            <Icons.Search size={14}/>
            <span className="mono" style={{ fontSize:14, fontWeight:600, color:'var(--text)' }}>1737543600</span>
            <span style={{ background:'var(--accent)', width:1.5, height:14, marginLeft:1, animation:'blink 1s steps(1) infinite' }}/>
          </div>
          <div style={{ marginTop:10, padding:'10px 12px', background:'var(--surface)', borderRadius:6, fontSize:12.5, color:'var(--text-2)' }}>
            → <span className="mono" style={{ fontWeight:600, color:'var(--text)' }}>22 jan 2025, 08:00 BRT</span>
            <div style={{ fontSize:11, color:'var(--text-3)', marginTop:2 }}>há 3 horas e 12 minutos</div>
          </div>
        </div>

        <div className="pane" style={{ padding:'16px 20px', flex:1, display:'flex', flexDirection:'column', gap:8, minHeight:0 }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
            <div className="label">Histórico</div>
            <button style={{ fontSize:11, color:'var(--text-3)' }}>Limpar</button>
          </div>
          <div style={{ flex:1, minHeight:0, overflow:'auto', display:'flex', flexDirection:'column', gap:6 }}>
            {[
              { ts: '1737543600',     time: 'há 3 min',  date: '22 jan 2025, 08:00 BRT' },
              { ts: '1735689600',     time: 'há 12 min', date: '01 jan 2025, 00:00 UTC' },
              { ts: '1640995200',     time: 'há 1 h',    date: '01 jan 2022, 00:00 UTC' },
              { ts: '1577836800000',  time: 'há 2 h',    date: '01 jan 2020, 00:00 UTC · ms' },
              { ts: '946684800',      time: 'ontem',     date: '01 jan 2000, 00:00 UTC' },
              { ts: '0',              time: 'ontem',     date: '01 jan 1970, 00:00 UTC · epoch' },
            ].map((h, i) => (
              <div key={i} style={{ padding:'8px 10px', borderRadius:6, background: i === 0 ? 'var(--accent-soft)' : 'var(--surface)', display:'flex', alignItems:'center', gap:10 }}>
                <Icons.Clock size={11}/>
                <div style={{ flex:1, minWidth:0 }}>
                  <div className="mono" style={{ fontSize:12, fontWeight:600, color:'var(--text)' }}>{h.ts}</div>
                  <div style={{ fontSize:10.5, color:'var(--text-3)' }}>{h.date}</div>
                </div>
                <span style={{ fontSize:10.5, color:'var(--text-3)' }}>{h.time}</span>
                <Icons.Copy size={11}/>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { TsV1, TsV2, TsV3, TsV4 });
