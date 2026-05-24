/* eslint-disable */
// 3 variations of an online dice roller.
// V1: classic D6 cube with 3D animation
// V2: multi-die RPG (D4/D6/D8/D10/D12/D20) with modifier and breakdown
// V3: dice bench with multiple rollers and chronological history

// ─── shared helpers ─────────────────────────────────────────────────────────
const DICE_FACES = {
  d4: [1, 2, 3, 4],
  d6: [1, 2, 3, 4, 5, 6],
  d8: [1, 2, 3, 4, 5, 6, 7, 8],
  d10: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  d12: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  d20: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
};

// D6 face dot positions for a six-pip pattern
const D6_DOTS = {
  1: [[50, 50]],
  2: [[28, 28], [72, 72]],
  3: [[28, 28], [50, 50], [72, 72]],
  4: [[28, 28], [72, 28], [28, 72], [72, 72]],
  5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]],
  6: [[28, 28], [72, 28], [28, 50], [72, 50], [28, 72], [72, 72]],
};

// SVG polygon shape for each non-D6 die (just for visual identity)
function DieIcon({ kind, value, size = 96, color = 'var(--accent)' }) {
  const stroke = color;
  const fill = 'var(--accent-soft)';
  const fs = Math.round(size * 0.34);
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.45;
  let path = '';
  if (kind === 'd4') {
    // upward triangle
    path = `M ${cx} ${cy - r} L ${cx + r * 0.866} ${cy + r * 0.5} L ${cx - r * 0.866} ${cy + r * 0.5} Z`;
  } else if (kind === 'd8') {
    // diamond (two stacked triangles)
    path = `M ${cx} ${cy - r} L ${cx + r * 0.85} ${cy} L ${cx} ${cy + r} L ${cx - r * 0.85} ${cy} Z`;
  } else if (kind === 'd10') {
    // pentagon pointed up
    const pts = [];
    for (let i = 0; i < 5; i++) {
      const a = (-90 + i * 72) * Math.PI / 180;
      pts.push(`${cx + Math.cos(a) * r},${cy + Math.sin(a) * r}`);
    }
    path = 'M ' + pts.join(' L ') + ' Z';
  } else if (kind === 'd12') {
    // pentagon pointed down (visual distinction from d10)
    const pts = [];
    for (let i = 0; i < 5; i++) {
      const a = (90 + i * 72) * Math.PI / 180;
      pts.push(`${cx + Math.cos(a) * r},${cy + Math.sin(a) * r}`);
    }
    path = 'M ' + pts.join(' L ') + ' Z';
  } else if (kind === 'd20') {
    // hexagon
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const a = (i * 60) * Math.PI / 180;
      pts.push(`${cx + Math.cos(a) * r},${cy + Math.sin(a) * r}`);
    }
    path = 'M ' + pts.join(' L ') + ' Z';
  } else if (kind === 'd6') {
    // rounded square (visual fallback when not the 3D cube)
    const s = r * 1.3;
    path = `M ${cx - s / 2} ${cy - s / 2} h ${s} v ${s} h ${-s} Z`;
  }
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ display: 'block' }}>
      <path d={path} fill={fill} stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
      <text x={cx} y={cy + fs * 0.18} textAnchor="middle" fill={stroke} fontFamily="var(--font)" fontWeight="700" fontSize={fs} fontVariantNumeric="tabular-nums">{value}</text>
    </svg>
  );
}

function rollDie(kind) {
  const faces = DICE_FACES[kind];
  return faces[Math.floor(Math.random() * faces.length)];
}

// ─── V1 · D6 clássico com cubo 3D ───────────────────────────────────────────
function DiceV1() {
  // CSS 3D cube; current face shown is just for display, the value is the model
  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: '#fafafa' }}>
      <style>{`
        @keyframes diceRoll {
          0%   { transform: rotateX(0deg) rotateY(0deg) rotateZ(0deg); }
          50%  { transform: rotateX(540deg) rotateY(720deg) rotateZ(180deg); }
          100% { transform: rotateX(720deg) rotateY(1080deg) rotateZ(360deg); }
        }
        .cube-scene { perspective: 1000px; perspective-origin: 50% 30%; }
        .cube { position: relative; transform-style: preserve-3d; }
        .cube.rolling { animation: diceRoll 0.8s ease-in-out; }
        .face { position: absolute; display: grid; grid-template-columns: repeat(3, 1fr); padding: 14px; background: #fff; border: 1.5px solid #1a1a20; border-radius: 16px; box-shadow: inset 0 0 0 4px #fff, inset 0 0 0 6px rgba(0,0,0,0.06); }
        .dot { background: #1a1a20; border-radius: 50%; align-self: center; justify-self: center; }
      `}</style>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', padding: '14px 24px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Icons.Dice size={20} />
          <h1 style={{ margin: 0, fontSize: 18, fontWeight: 700, letterSpacing: '-0.01em' }}>Girar dado</h1>
          <span className="chip chip-accent" style={{ marginLeft: 8 }}>D6 clássico</span>
        </div>
        <div style={{ flex: 1 }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 12, color: 'var(--text-3)' }}>Modo</span>
          <button className="toggle on">D6</button>
          <button className="toggle">Multi-dado</button>
        </div>
      </div>

      {/* Stage */}
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 280px', minHeight: 0 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 32, position: 'relative' }}>
          {/* Floor shadow */}
          <div style={{ position: 'absolute', bottom: 110, left: '50%', transform: 'translateX(-50%)', width: 200, height: 24, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(0,0,0,0.18), transparent 70%)' }} />
          {/* 3D Cube */}
          <div className="cube-scene" style={{ width: 220, height: 220, marginBottom: 32 }}>
            <div className="cube rolling" style={{ width: 220, height: 220 }}>
              {/* Front face — value 5 */}
              <div className="face" style={{ width: 220, height: 220, transform: 'translateZ(110px)' }}>
                {[1,2,3,4,5,6,7,8,9].map(i => (
                  <div key={i} className="dot" style={{ width: 22, height: 22, opacity: ([0,2,4,6,8].includes(i-1) ? 1 : 0) }} />
                ))}
              </div>
              <div className="face" style={{ width: 220, height: 220, transform: 'rotateY(180deg) translateZ(110px)' }}>
                {[1,2,3,4,5,6,7,8,9].map(i => (
                  <div key={i} className="dot" style={{ width: 22, height: 22, opacity: ([0,1,2,3,4,5,6,7,8].includes(i-1) ? 1 : 0) }} />
                ))}
              </div>
              <div className="face" style={{ width: 220, height: 220, transform: 'rotateY(90deg) translateZ(110px)' }}>
                {[1,2,3,4,5,6,7,8,9].map(i => (
                  <div key={i} className="dot" style={{ width: 22, height: 22, opacity: ([0,2,8].includes(i-1) ? 1 : 0) }} />
                ))}
              </div>
              <div className="face" style={{ width: 220, height: 220, transform: 'rotateY(-90deg) translateZ(110px)' }}>
                {[1,2,3,4,5,6,7,8,9].map(i => (
                  <div key={i} className="dot" style={{ width: 22, height: 22, opacity: ([0,4,8].includes(i-1) ? 1 : 0) }} />
                ))}
              </div>
              <div className="face" style={{ width: 220, height: 220, transform: 'rotateX(90deg) translateZ(110px)' }}>
                {[1,2,3,4,5,6,7,8,9].map(i => (
                  <div key={i} className="dot" style={{ width: 22, height: 22, opacity: ([4].includes(i-1) ? 1 : 0) }} />
                ))}
              </div>
              <div className="face" style={{ width: 220, height: 220, transform: 'rotateX(-90deg) translateZ(110px)' }}>
                {[1,2,3,4,5,6,7,8,9].map(i => (
                  <div key={i} className="dot" style={{ width: 22, height: 22, opacity: ([0,4,8].includes(i-1) ? 1 : 0) }} />
                ))}
              </div>
            </div>
          </div>

          {/* Result */}
          <div style={{ textAlign: 'center' }}>
            <div className="label" style={{ marginBottom: 6 }}>Resultado</div>
            <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1, letterSpacing: '-0.04em', fontFamily: 'var(--mono)' }}>5</div>
          </div>

          {/* Action */}
          <button className="btn btn-primary" style={{ marginTop: 24, padding: '12px 32px', fontSize: 15, fontWeight: 600, borderRadius: 'var(--radius)' }}>
            <Icons.Shuffle size={16} /> Rolar dado
            <span style={{ marginLeft: 10, opacity: 0.7, fontWeight: 400, fontSize: 12 }}>espaço</span>
          </button>
        </div>

        {/* Right sidebar */}
        <div style={{ borderLeft: '1px solid var(--border)', background: '#fff', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)' }}>
            <div className="label" style={{ marginBottom: 8 }}>Estatísticas</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
              {[{ k: 'Rolagens', v: '24' }, { k: 'Média', v: '3,6' }, { k: 'Streak', v: '2×6' }].map(s => (
                <div key={s.k} style={{ background: 'var(--surface-2)', borderRadius: 'var(--radius-sm)', padding: '8px 6px', textAlign: 'center' }}>
                  <div style={{ fontSize: 18, fontWeight: 700, fontFamily: 'var(--mono)' }}>{s.v}</div>
                  <div style={{ fontSize: 10, color: 'var(--text-3)', marginTop: 2, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{s.k}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)' }}>
            <div className="label" style={{ marginBottom: 8 }}>Frequência</div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 64 }}>
              {[3, 5, 4, 2, 7, 3].map((v, i) => (
                <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                  <div style={{ width: '100%', height: v * 7, background: i === 4 ? 'var(--accent)' : 'var(--accent-soft)', borderRadius: 3 }} />
                  <span style={{ fontSize: 10, color: 'var(--text-3)', fontFamily: 'var(--mono)' }}>{i+1}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ padding: '14px 16px', flex: 1, overflow: 'auto' }}>
            <div className="label" style={{ marginBottom: 8 }}>Histórico</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {[5, 3, 6, 1, 4, 6, 2, 5].map((v, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 8px', borderRadius: 'var(--radius-sm)', background: i === 0 ? 'var(--accent-soft)' : 'transparent' }}>
                  <span style={{ width: 24, height: 24, borderRadius: 6, background: '#fff', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--mono)', fontWeight: 600, fontSize: 12 }}>{v}</span>
                  <span style={{ fontSize: 11, color: 'var(--text-3)' }}>{i === 0 ? 'agora' : `${i}× atrás`}</span>
                  {v === 6 && <span className="chip" style={{ marginLeft: 'auto', background: 'var(--warn-soft)', color: 'var(--warn)' }}>máx</span>}
                  {v === 1 && <span className="chip" style={{ marginLeft: 'auto', background: 'var(--del-soft)', color: 'var(--del)' }}>mín</span>}
                </div>
              ))}
            </div>
          </div>
          <div style={{ padding: '10px 16px', borderTop: '1px solid var(--border)', display: 'flex', gap: 6 }}>
            <button className="btn btn-sm" style={{ flex: 1 }}><Icons.Trash size={12} /> Limpar</button>
            <button className="btn btn-sm" style={{ flex: 1 }}><Icons.Download size={12} /> Exportar</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── V2 · Multi-dado RPG ────────────────────────────────────────────────────
function DiceV2() {
  const dice = [
    { kind: 'd4', value: 3, count: 0 },
    { kind: 'd6', value: 5, count: 2 },
    { kind: 'd8', value: 7, count: 0 },
    { kind: 'd10', value: 2, count: 0 },
    { kind: 'd12', value: 9, count: 0 },
    { kind: 'd20', value: 17, count: 1 },
  ];
  // Visualised: 2d6 + 1d20 = 5 + 4 + 17 = 26
  const rolled = [
    { kind: 'd6', value: 5 },
    { kind: 'd6', value: 4 },
    { kind: 'd20', value: 17 },
  ];
  const modifier = 2;
  const total = rolled.reduce((a, r) => a + r.value, 0) + modifier;

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: '#fafafa' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', padding: '14px 24px', borderBottom: '1px solid var(--border)', background: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Icons.Dice size={20} />
          <h1 style={{ margin: 0, fontSize: 18, fontWeight: 700, letterSpacing: '-0.01em' }}>Multi-dado</h1>
          <span className="chip chip-accent" style={{ marginLeft: 8 }}>RPG</span>
        </div>
        <div style={{ flex: 1 }} />
        <span style={{ fontSize: 12, color: 'var(--text-3)', marginRight: 12 }}>Fórmula</span>
        <span className="mono" style={{ background: 'var(--surface-2)', padding: '5px 10px', borderRadius: 'var(--radius-sm)', fontSize: 13, fontWeight: 600 }}>2d6 + 1d20 + 2</span>
      </div>

      {/* Die-type selector */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 24px', background: '#fff', borderBottom: '1px solid var(--border)' }}>
        <span className="label">Tipo de dado</span>
        {dice.map(d => {
          const active = d.count > 0;
          return (
            <div key={d.kind} style={{
              display: 'flex', alignItems: 'center', gap: 6, padding: '6px 4px 6px 12px', borderRadius: 'var(--radius)',
              border: active ? '1.5px solid var(--accent)' : '1px solid var(--border)',
              background: active ? 'var(--accent-soft)' : '#fff', color: active ? 'var(--accent)' : 'var(--text-2)',
            }}>
              <span style={{ fontWeight: 700, fontSize: 13, fontFamily: 'var(--mono)' }}>{d.kind.toUpperCase()}</span>
              {active && <span style={{ fontSize: 11, opacity: 0.7 }}>×{d.count}</span>}
              <div style={{ display: 'flex', flexDirection: 'column', marginLeft: 4 }}>
                <button style={{ padding: '0 6px', fontSize: 10, color: active ? 'var(--accent)' : 'var(--text-3)' }}>+</button>
                <button style={{ padding: '0 6px', fontSize: 10, color: active ? 'var(--accent)' : 'var(--text-3)' }}>−</button>
              </div>
            </div>
          );
        })}
        <div style={{ flex: 1 }} />
        <span className="label">Modificador</span>
        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border-strong)', borderRadius: 'var(--radius-sm)', background: '#fff' }}>
          <button style={{ padding: '6px 10px', color: 'var(--text-3)' }}>−</button>
          <span style={{ padding: '0 10px', fontFamily: 'var(--mono)', fontWeight: 600 }}>+{modifier}</span>
          <button style={{ padding: '6px 10px', color: 'var(--text-3)' }}>+</button>
        </div>
      </div>

      {/* Stage */}
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 320px', minHeight: 0 }}>
        {/* Center: rolled dice */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 32, position: 'relative' }}>
          <div style={{ display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center', marginBottom: 32 }}>
            {rolled.map((r, i) => (
              <div key={i} style={{ textAlign: 'center', transform: `rotate(${(i - 1) * 6}deg)` }}>
                <DieIcon kind={r.kind} value={r.value} size={120} />
                <div style={{ marginTop: 6, fontSize: 11, color: 'var(--text-3)', fontFamily: 'var(--mono)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{r.kind}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 24 }}>
            <span className="label">Total</span>
            <span style={{ fontSize: 64, fontWeight: 700, lineHeight: 1, letterSpacing: '-0.04em', fontFamily: 'var(--mono)' }}>{total}</span>
          </div>

          <button className="btn btn-primary" style={{ padding: '12px 32px', fontSize: 15, fontWeight: 600, borderRadius: 'var(--radius)' }}>
            <Icons.Shuffle size={16} /> Rolar
            <span style={{ marginLeft: 10, opacity: 0.7, fontWeight: 400, fontSize: 12 }}>espaço</span>
          </button>
        </div>

        {/* Right: breakdown */}
        <div style={{ borderLeft: '1px solid var(--border)', background: '#fff', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)' }}>
            <div className="label" style={{ marginBottom: 10 }}>Detalhamento</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { label: '2d6', detail: '5 + 4', sum: 9 },
                { label: '1d20', detail: '17', sum: 17 },
                { label: 'modificador', detail: '+2', sum: 2 },
              ].map(g => (
                <div key={g.label} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0' }}>
                  <span className="mono" style={{ fontSize: 12, fontWeight: 600, minWidth: 56 }}>{g.label}</span>
                  <span style={{ fontSize: 11, color: 'var(--text-3)', flex: 1, fontFamily: 'var(--mono)' }}>{g.detail}</span>
                  <span className="mono" style={{ fontWeight: 700, fontSize: 14, fontVariantNumeric: 'tabular-nums' }}>{g.sum}</span>
                </div>
              ))}
              <div style={{ height: 1, background: 'var(--border)', margin: '4px 0' }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 12, fontWeight: 700 }}>Soma</span>
                <span style={{ flex: 1 }} />
                <span className="mono" style={{ fontWeight: 700, fontSize: 18, color: 'var(--accent)' }}>{total}</span>
              </div>
            </div>
          </div>

          <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)' }}>
            <div className="label" style={{ marginBottom: 8 }}>Atalhos comuns</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {['1d20', '1d20+5', '4d6 drop low', '2d6+3', '1d100'].map(p => (
                <button key={p} className="chip" style={{ background: '#fff', border: '1px solid var(--border)' }}>{p}</button>
              ))}
            </div>
          </div>

          <div style={{ padding: '14px 16px', flex: 1, overflow: 'auto' }}>
            <div className="label" style={{ marginBottom: 8 }}>Histórico recente</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {[
                { f: '2d6+1d20+2', t: 28, time: 'agora' },
                { f: '1d20+5', t: 24, time: '12s' },
                { f: '4d6', t: 17, time: '34s' },
                { f: '1d100', t: 84, time: '1m' },
                { f: '2d6', t: 11, time: '3m' },
              ].map((h, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 8px', borderRadius: 'var(--radius-sm)', background: i === 0 ? 'var(--accent-soft)' : 'transparent' }}>
                  <span className="mono" style={{ fontSize: 11, flex: 1, color: 'var(--text-2)' }}>{h.f}</span>
                  <span className="mono" style={{ fontWeight: 700, fontSize: 13 }}>{h.t}</span>
                  <span style={{ fontSize: 10, color: 'var(--text-3)', minWidth: 32, textAlign: 'right' }}>{h.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── V3 · Bench com múltiplos lançadores + histórico cronológico ────────────
function DiceV3() {
  const rollers = [
    { name: 'Ataque', dice: { d20: 1 }, mod: 5, last: { rolls: [{ k: 'd20', v: 17 }], mod: 5, total: 22, success: true } },
    { name: 'Dano',   dice: { d6: 2, d4: 1 },  mod: 3, last: { rolls: [{ k: 'd6', v: 5 }, { k: 'd6', v: 2 }, { k: 'd4', v: 3 }], mod: 3, total: 13, success: null } },
    { name: 'Skill',  dice: { d20: 1 },        mod: 7, last: { rolls: [{ k: 'd20', v: 4 }],  mod: 7, total: 11, success: false } },
  ];

  return (
    <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '260px 1fr 320px', background: '#fff' }}>
      {/* Left: rollers */}
      <div style={{ borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Icons.Dice size={16} />
          <span style={{ fontSize: 13, fontWeight: 700 }}>Lançadores</span>
          <div style={{ flex: 1 }} />
          <button className="btn btn-ghost btn-sm" style={{ padding: '4px 6px' }}><Icons.Plus size={12} /></button>
        </div>
        <div style={{ flex: 1, overflow: 'auto', padding: 8 }}>
          {rollers.map((r, i) => {
            const active = i === 1;
            const formula = Object.entries(r.dice).map(([k, c]) => `${c}${k}`).join('+') + (r.mod ? `+${r.mod}` : '');
            return (
              <div key={r.name} style={{
                padding: 10, marginBottom: 8, borderRadius: 'var(--radius)',
                border: active ? '1.5px solid var(--accent)' : '1px solid var(--border)',
                background: active ? 'var(--accent-soft)' : '#fff',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                  <span style={{ fontWeight: 600, fontSize: 13, color: active ? 'var(--accent)' : 'var(--text)' }}>{r.name}</span>
                  <div style={{ flex: 1 }} />
                  <Icons.Settings size={12} />
                </div>
                <div className="mono" style={{ fontSize: 11, color: 'var(--text-3)', marginBottom: 8 }}>{formula}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  {Object.entries(r.dice).map(([k, c]) => (
                    <span key={k} style={{
                      padding: '2px 7px', borderRadius: 999, background: '#fff', border: '1px solid var(--border)',
                      fontSize: 10, fontWeight: 600, fontFamily: 'var(--mono)',
                    }}>{c}{k}</span>
                  ))}
                  <div style={{ flex: 1 }} />
                  <button className="btn btn-sm" style={{ background: active ? 'var(--accent)' : '#fff', color: active ? '#fff' : 'var(--text)', borderColor: active ? 'var(--accent)' : 'var(--border-strong)' }}>
                    <Icons.Play size={10} /> Rolar
                  </button>
                </div>
              </div>
            );
          })}
          <button style={{
            display: 'block', width: '100%', padding: '10px 12px', borderRadius: 'var(--radius)',
            border: '1px dashed var(--border-strong)', color: 'var(--text-3)', fontSize: 12,
            background: 'transparent',
          }}>+ Novo lançador</button>
        </div>
        <div style={{ padding: 10, borderTop: '1px solid var(--border)' }}>
          <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '10px 0' }}>
            <Icons.Shuffle size={14} /> Rolar todos
          </button>
        </div>
      </div>

      {/* Center: stage */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '14px 24px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 18, fontWeight: 700 }}>Dano</span>
              <span className="chip chip-accent">ativo</span>
            </div>
            <div className="mono" style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 2 }}>2d6+1d4+3 · espada longa</div>
          </div>
          <div style={{ flex: 1 }} />
          <button className="btn btn-sm"><Icons.Refresh size={12} /> Reroll</button>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(180deg, #fafafa 0%, #f3f3f4 100%)', position: 'relative' }}>
          {/* Decorative grid */}
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.04 }}>
            <pattern id="dotgrid" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="currentColor" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#dotgrid)" />
          </svg>

          {/* Three rolled dice */}
          <div style={{ display: 'flex', gap: 28, marginBottom: 20, zIndex: 1 }}>
            <div style={{ transform: 'rotate(-4deg)' }}><DieIcon kind="d6" value={5} size={108} /></div>
            <div style={{ transform: 'rotate(3deg) translateY(8px)' }}><DieIcon kind="d6" value={2} size={108} /></div>
            <div style={{ transform: 'rotate(-2deg)' }}><DieIcon kind="d4" value={3} size={108} /></div>
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, zIndex: 1 }}>
            <span className="mono" style={{ fontSize: 13, color: 'var(--text-3)' }}>5 + 2 + 3 + 3 =</span>
            <span style={{ fontSize: 56, fontWeight: 700, lineHeight: 1, letterSpacing: '-0.04em', fontFamily: 'var(--mono)' }}>13</span>
          </div>
        </div>
      </div>

      {/* Right: history */}
      <div style={{ borderLeft: '1px solid var(--border)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Icons.History size={14} />
          <span style={{ fontSize: 13, fontWeight: 700 }}>Histórico</span>
          <div style={{ flex: 1 }} />
          <span style={{ fontSize: 11, color: 'var(--text-3)' }}>12 rolagens</span>
        </div>
        <div style={{ flex: 1, overflow: 'auto', padding: 14 }}>
          {[
            { name: 'Dano', formula: '2d6+1d4+3', rolls: '5+2+3+3', total: 13, time: 'agora', tone: 'accent' },
            { name: 'Ataque', formula: '1d20+5', rolls: '17+5', total: 22, time: '8s', tone: 'add', tag: 'crítico próximo' },
            { name: 'Skill', formula: '1d20+7', rolls: '4+7', total: 11, time: '22s', tone: 'del', tag: 'falhou' },
            { name: 'Ataque', formula: '1d20+5', rolls: '8+5', total: 13, time: '1m' },
            { name: 'Dano', formula: '2d6+1d4+3', rolls: '3+4+1+3', total: 11, time: '1m' },
            { name: 'Iniciativa', formula: '1d20+3', rolls: '14+3', total: 17, time: '3m' },
            { name: 'Skill', formula: '1d20+7', rolls: '20+7', total: 27, time: '4m', tone: 'warn', tag: 'crítico' },
          ].map((h, i) => (
            <div key={i} style={{ position: 'relative', paddingLeft: 18, paddingBottom: 14, marginBottom: 4 }}>
              {/* Timeline rail */}
              <div style={{ position: 'absolute', left: 5, top: 16, bottom: 0, width: 1, background: 'var(--border)' }} />
              <div style={{
                position: 'absolute', left: 0, top: 6, width: 11, height: 11, borderRadius: '50%',
                background: i === 0 ? 'var(--accent)' : '#fff',
                border: `2px solid ${i === 0 ? 'var(--accent)' : 'var(--border-strong)'}`,
              }} />
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                <span style={{ fontSize: 12, fontWeight: 600 }}>{h.name}</span>
                <span className="mono" style={{ fontSize: 10, color: 'var(--text-3)' }}>{h.formula}</span>
                <div style={{ flex: 1 }} />
                <span className="mono" style={{ fontWeight: 700, fontSize: 14 }}>{h.total}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 3 }}>
                <span className="mono" style={{ fontSize: 10, color: 'var(--text-3)' }}>{h.rolls}</span>
                {h.tag && (
                  <span className="chip" style={{
                    background: h.tone === 'add' ? 'var(--add-soft)' : h.tone === 'del' ? 'var(--del-soft)' : h.tone === 'warn' ? 'var(--warn-soft)' : 'var(--surface-2)',
                    color: h.tone === 'add' ? 'var(--add)' : h.tone === 'del' ? 'var(--del)' : h.tone === 'warn' ? 'var(--warn)' : 'var(--text-2)',
                    fontSize: 10, padding: '1px 6px',
                  }}>{h.tag}</span>
                )}
                <div style={{ flex: 1 }} />
                <span style={{ fontSize: 10, color: 'var(--text-3)' }}>{h.time}</span>
              </div>
            </div>
          ))}
        </div>
        <div style={{ padding: 10, borderTop: '1px solid var(--border)', display: 'flex', gap: 6 }}>
          <button className="btn btn-sm" style={{ flex: 1 }}><Icons.Trash size={12} /> Limpar</button>
          <button className="btn btn-sm" style={{ flex: 1 }}><Icons.Copy size={12} /> Copiar</button>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { DiceV1, DiceV2, DiceV3 });
