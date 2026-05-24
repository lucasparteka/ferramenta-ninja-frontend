/* eslint-disable */
// 3 variations of a Brazilian car license plate generator.
// V1: single big plate + form
// V2: side-by-side old vs Mercosul comparison
// V3: gallery/batch generation with filters

// ─── shared atoms ───────────────────────────────────────────────────────────
const UFS = ['SP', 'RJ', 'MG', 'RS', 'PR', 'SC', 'BA', 'PE', 'CE', 'DF', 'GO', 'ES', 'MT', 'MS', 'AM', 'PA'];
const CIDADES = {
  SP: 'SÃO PAULO', RJ: 'RIO DE JANEIRO', MG: 'BELO HORIZONTE', RS: 'PORTO ALEGRE',
  PR: 'CURITIBA', SC: 'FLORIANÓPOLIS', BA: 'SALVADOR', PE: 'RECIFE', CE: 'FORTALEZA',
  DF: 'BRASÍLIA', GO: 'GOIÂNIA', ES: 'VITÓRIA', MT: 'CUIABÁ', MS: 'CAMPO GRANDE',
  AM: 'MANAUS', PA: 'BELÉM',
};

// Single SVG mercosul flag (small)
function FlagBR({ size = 18 }) {
  return (
    <svg width={size} height={size * 0.7} viewBox="0 0 100 70" style={{ display: 'block' }}>
      <rect width="100" height="70" fill="#009c3b" />
      <path d="M 50 8 L 92 35 L 50 62 L 8 35 Z" fill="#ffdf00" />
      <circle cx="50" cy="35" r="13" fill="#002776" />
      <path d="M 38 32 Q 50 28 62 32" stroke="#fff" strokeWidth="1.6" fill="none" />
    </svg>
  );
}

function FlagMercosul({ size = 18 }) {
  return (
    <svg width={size * 1.4} height={size * 0.7} viewBox="0 0 140 70" style={{ display: 'block' }}>
      <rect width="140" height="70" fill="#0033a0" />
      <text x="70" y="32" textAnchor="middle" fill="#fff" fontFamily="Arial" fontWeight="700" fontSize="12">MERCOSUR</text>
      <text x="70" y="48" textAnchor="middle" fill="#fff" fontFamily="Arial" fontWeight="700" fontSize="12">MERCOSUL</text>
    </svg>
  );
}

// Renders an "antiga" (1990–2018) plate
function PlateAntiga({ chars = 'ABC-1234', uf = 'SP', cidade = 'SÃO PAULO', width = 420, scale = 1 }) {
  const h = width * 0.32; // aspect ratio ≈ 1:0.32 for Brazilian plate
  return (
    <div style={{
      width, height: h,
      background: 'linear-gradient(180deg, #f8f8f8, #e2e2e2)',
      border: `${2 * scale}px solid #1a1a20`,
      borderRadius: 6 * scale,
      display: 'flex', flexDirection: 'column',
      boxShadow: '0 2px 6px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.6)',
      fontFamily: 'var(--font)',
      overflow: 'hidden',
      position: 'relative',
    }}>
      {/* Top blue header */}
      <div style={{
        height: h * 0.22,
        background: '#003d7a',
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: h * 0.13,
        letterSpacing: '0.08em',
        fontWeight: 600,
        borderBottom: `${1 * scale}px solid #1a1a20`,
      }}>
        {cidade} — {uf}
      </div>
      {/* Plate number */}
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'Mandatory, "Arial Black", sans-serif',
        fontWeight: 900,
        fontSize: h * 0.55,
        letterSpacing: '0.04em',
        color: '#0a0a0e',
        textShadow: '0 1px 0 rgba(255,255,255,0.4)',
      }}>
        {chars}
      </div>
    </div>
  );
}

// Renders a "Mercosul" plate
function PlateMercosul({ chars = 'ABC1D23', uf = 'SP', cidade = 'SÃO PAULO', width = 420, scale = 1 }) {
  const h = width * 0.32;
  return (
    <div style={{
      width, height: h,
      background: '#ffffff',
      border: `${2 * scale}px solid #1a1a20`,
      borderRadius: 6 * scale,
      display: 'flex', flexDirection: 'column',
      boxShadow: '0 2px 6px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.6)',
      overflow: 'hidden',
      position: 'relative',
    }}>
      {/* Top blue header with Mercosul */}
      <div style={{
        height: h * 0.20,
        background: '#0033a0',
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        padding: `0 ${h * 0.06}px`,
        gap: h * 0.05,
        fontSize: h * 0.11,
        fontWeight: 600,
        letterSpacing: '0.04em',
        borderBottom: `${1 * scale}px solid #1a1a20`,
      }}>
        <FlagMercosul size={h * 0.16} />
        <span style={{ marginLeft: 4 }}>BRASIL</span>
        <div style={{ flex: 1 }} />
        <span style={{ fontSize: h * 0.10 }}>{cidade} — {uf}</span>
        <FlagBR size={h * 0.18} />
      </div>
      {/* Plate number */}
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'Mandatory, "Arial Black", sans-serif',
        fontWeight: 900,
        fontSize: h * 0.50,
        letterSpacing: '0.05em',
        color: '#0a0a0e',
      }}>
        {chars}
      </div>
    </div>
  );
}

// ─── V1 · Single plate (big) + form ─────────────────────────────────────────
function PlacaV1() {
  const tipo = 'mercosul';
  const chars = 'ABC1D23';
  const uf = 'SP';

  return (
    <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '320px 1fr', background: '#fafafa' }}>
      {/* Form */}
      <div style={{ borderRight: '1px solid var(--border)', background: '#fff', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Icons.Car size={18} />
          <span style={{ fontSize: 14, fontWeight: 700 }}>Gerador de placa</span>
        </div>
        <div style={{ flex: 1, overflow: 'auto', padding: '16px 16px' }}>
          <div className="label" style={{ marginBottom: 8 }}>Modelo</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 18 }}>
            <button className="toggle" style={{ justifyContent: 'center', padding: '10px 0' }}>
              <span style={{ fontWeight: 600 }}>Antiga</span>
            </button>
            <button className="toggle on" style={{ justifyContent: 'center', padding: '10px 0' }}>
              <span style={{ fontWeight: 600 }}>Mercosul</span>
            </button>
          </div>

          <div className="label" style={{ marginBottom: 6 }}>Padrão</div>
          <div className="mono" style={{ fontSize: 12, color: 'var(--text-3)', marginBottom: 10, background: 'var(--surface-2)', padding: '6px 10px', borderRadius: 'var(--radius-sm)' }}>
            LLL NLN N (3 letras · 1 num · 1 letra · 2 num)
          </div>

          <div className="label" style={{ marginBottom: 8 }}>Caracteres</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, marginBottom: 16 }}>
            {chars.split('').map((c, i) => (
              <input key={i} value={c} readOnly style={{
                width: '100%', textAlign: 'center', padding: '10px 0',
                border: '1px solid var(--border-strong)', borderRadius: 'var(--radius-sm)',
                background: '#fff', fontFamily: 'var(--mono)', fontWeight: 700, fontSize: 14,
              }} />
            ))}
          </div>

          <div className="label" style={{ marginBottom: 8 }}>Estado (UF)</div>
          <select style={{
            width: '100%', padding: '9px 10px', marginBottom: 16,
            border: '1px solid var(--border-strong)', borderRadius: 'var(--radius-sm)',
            background: '#fff', fontSize: 13,
          }}>
            <option>SP · São Paulo</option>
          </select>

          <div className="label" style={{ marginBottom: 8 }}>Categoria</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 16 }}>
            {[
              { label: 'Particular', active: true, color: '#fff' },
              { label: 'Comercial', color: '#e63946' },
              { label: 'Oficial', color: '#003d7a' },
              { label: 'Colecionador', color: '#1a1a20' },
            ].map(c => (
              <button key={c.label} className={'toggle' + (c.active ? ' on' : '')} style={{ padding: '5px 9px' }}>
                <span style={{ width: 10, height: 10, borderRadius: 2, background: c.color, border: '1px solid rgba(0,0,0,0.15)' }} />
                {c.label}
              </button>
            ))}
          </div>

          <button className="btn" style={{ width: '100%', justifyContent: 'center', padding: '10px 0', marginBottom: 8 }}>
            <Icons.Shuffle size={14} /> Gerar aleatória
          </button>
          <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '10px 0' }}>
            <Icons.Refresh size={14} /> Atualizar
          </button>
        </div>
      </div>

      {/* Preview */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '14px 24px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 8, background: '#fff' }}>
          <span style={{ fontSize: 13, fontWeight: 600 }}>Pré-visualização</span>
          <span className="chip">Mercosul · particular</span>
          <div style={{ flex: 1 }} />
          <button className="btn btn-sm"><Icons.Download size={12} /> SVG</button>
          <button className="btn btn-sm"><Icons.Download size={12} /> PNG</button>
          <button className="btn btn-sm"><Icons.Copy size={12} /> Copiar</button>
        </div>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40, background: 'linear-gradient(180deg, #fafafa, #ececee)' }}>
          {/* Decorative "floor" shadow */}
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', bottom: -28, left: '50%', transform: 'translateX(-50%)', width: 460, height: 22, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(0,0,0,0.22), transparent 70%)' }} />
            <PlateMercosul chars={chars} uf={uf} cidade={CIDADES[uf]} width={580} scale={1.4} />
          </div>
        </div>
        <div style={{ padding: '12px 24px', borderTop: '1px solid var(--border)', background: '#fff', display: 'flex', alignItems: 'center', gap: 14, fontSize: 12, color: 'var(--text-3)' }}>
          <span><Icons.Hash size={11} /> Padrão Mercosul oficial</span>
          <span>·</span>
          <span>Dimensão real: 400 × 130 mm</span>
          <span>·</span>
          <span>Tipografia: Mandatory</span>
          <div style={{ flex: 1 }} />
          <span style={{ color: 'var(--text-3)' }}>Geração apenas para fins fictícios.</span>
        </div>
      </div>
    </div>
  );
}

// ─── V2 · Antigo vs Mercosul comparison ─────────────────────────────────────
function PlacaV2() {
  const chars = 'ABC1D23';
  const charsAntigo = 'ABC-1D23'; // converted display
  const uf = 'RJ';

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: '#fafafa' }}>
      <div style={{ display: 'flex', alignItems: 'center', padding: '14px 24px', borderBottom: '1px solid var(--border)', background: '#fff', gap: 10 }}>
        <Icons.Car size={18} />
        <span style={{ fontSize: 16, fontWeight: 700 }}>Comparar modelos de placa</span>
        <span className="chip chip-accent" style={{ marginLeft: 4 }}>antigo ↔ mercosul</span>
        <div style={{ flex: 1 }} />
        <button className="btn btn-sm"><Icons.Shuffle size={12} /> Aleatória</button>
        <button className="btn btn-sm"><Icons.Download size={12} /> Exportar ambas</button>
      </div>

      {/* Compact controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 24px', borderBottom: '1px solid var(--border)', background: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="label">Caracteres</span>
          {chars.split('').map((c, i) => (
            <input key={i} value={c} readOnly style={{
              width: 28, height: 32, textAlign: 'center',
              border: '1px solid var(--border-strong)', borderRadius: 4,
              background: '#fff', fontFamily: 'var(--mono)', fontWeight: 700, fontSize: 13,
            }} />
          ))}
        </div>
        <div style={{ width: 1, height: 28, background: 'var(--border)' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="label">UF</span>
          <select style={{ padding: '6px 10px', border: '1px solid var(--border-strong)', borderRadius: 'var(--radius-sm)', background: '#fff', fontSize: 12 }}>
            <option>RJ · Rio de Janeiro</option>
          </select>
        </div>
        <div style={{ flex: 1 }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 11, color: 'var(--text-3)' }}>Sincronizar caracteres entre modelos</span>
          <button className="toggle on" style={{ padding: '4px 8px', fontSize: 11 }}><span className="dot" /> ativo</button>
        </div>
      </div>

      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: 0 }}>
        {/* Antiga */}
        <div style={{ borderRight: '1px solid var(--border)', padding: '32px 32px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 18 }}>
            <span style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg, #f8f8f8, #e2e2e2)', border: '1px solid #1a1a20', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--mono)', fontWeight: 700, fontSize: 13 }}>A1</span>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700 }}>Modelo antigo</div>
              <div style={{ fontSize: 11, color: 'var(--text-3)' }}>vigência 1990 — 2018</div>
            </div>
          </div>

          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            <div style={{ position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)', width: 360, height: 18, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(0,0,0,0.20), transparent 70%)' }} />
            <PlateAntiga chars="ABC-1234" uf={uf} cidade={CIDADES[uf]} width={440} scale={1.2} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, fontSize: 12, marginTop: 14 }}>
            <div>
              <div className="label" style={{ marginBottom: 3 }}>Padrão</div>
              <div className="mono">3 letras + 4 números</div>
            </div>
            <div>
              <div className="label" style={{ marginBottom: 3 }}>Cor</div>
              <div>Cinza (particular)</div>
            </div>
            <div>
              <div className="label" style={{ marginBottom: 3 }}>Combinações</div>
              <div className="mono">175,76 milhões</div>
            </div>
            <div>
              <div className="label" style={{ marginBottom: 3 }}>Status</div>
              <div style={{ color: 'var(--del)' }}>Não emitida desde 2018</div>
            </div>
          </div>
        </div>

        {/* Mercosul */}
        <div style={{ padding: '32px 32px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 18 }}>
            <span style={{ width: 32, height: 32, borderRadius: 8, background: '#fff', border: '1px solid #1a1a20', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ width: 14, height: 7, background: '#0033a0', borderRadius: 1 }} />
            </span>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700 }}>Mercosul</div>
              <div style={{ fontSize: 11, color: 'var(--text-3)' }}>vigência 2018 — atual</div>
            </div>
            <span className="chip chip-accent" style={{ marginLeft: 4 }}>atual</span>
          </div>

          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            <div style={{ position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)', width: 360, height: 18, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(0,0,0,0.20), transparent 70%)' }} />
            <PlateMercosul chars={chars} uf={uf} cidade={CIDADES[uf]} width={440} scale={1.2} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, fontSize: 12, marginTop: 14 }}>
            <div>
              <div className="label" style={{ marginBottom: 3 }}>Padrão</div>
              <div className="mono">LLL N L NN</div>
            </div>
            <div>
              <div className="label" style={{ marginBottom: 3 }}>Cor</div>
              <div>Branca (particular)</div>
            </div>
            <div>
              <div className="label" style={{ marginBottom: 3 }}>Combinações</div>
              <div className="mono">456,98 milhões</div>
            </div>
            <div>
              <div className="label" style={{ marginBottom: 3 }}>Status</div>
              <div style={{ color: 'var(--add)' }}>Em emissão</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── V3 · Gallery / batch ───────────────────────────────────────────────────
function PlacaV3() {
  const plates = [
    { type: 'mercosul', chars: 'ABC1D23', uf: 'SP', sel: true },
    { type: 'antiga',   chars: 'XYZ-9876', uf: 'RJ' },
    { type: 'mercosul', chars: 'KLM4P19', uf: 'MG', sel: true },
    { type: 'mercosul', chars: 'BRT7Q05', uf: 'RS' },
    { type: 'antiga',   chars: 'PRO-3214', uf: 'SC', sel: true },
    { type: 'mercosul', chars: 'NAS6A41', uf: 'BA' },
    { type: 'antiga',   chars: 'CWB-5588', uf: 'PR' },
    { type: 'mercosul', chars: 'DEV3D77', uf: 'DF', sel: true },
    { type: 'antiga',   chars: 'GYN-2090', uf: 'GO' },
  ];
  const selected = plates.filter(p => p.sel).length;

  return (
    <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '220px 1fr 280px', background: '#fafafa' }}>
      {/* Filters */}
      <div style={{ borderRight: '1px solid var(--border)', background: '#fff', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Icons.Filter size={14} />
          <span style={{ fontSize: 13, fontWeight: 700 }}>Filtros</span>
        </div>
        <div style={{ flex: 1, overflow: 'auto', padding: '14px 16px' }}>
          <div className="label" style={{ marginBottom: 8 }}>Modelo</div>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, padding: '4px 0' }}>
            <input type="checkbox" defaultChecked /> Antigo <span style={{ color: 'var(--text-3)', marginLeft: 'auto' }}>3</span>
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, padding: '4px 0' }}>
            <input type="checkbox" defaultChecked /> Mercosul <span style={{ color: 'var(--text-3)', marginLeft: 'auto' }}>5</span>
          </label>

          <div className="label" style={{ marginBottom: 8, marginTop: 18 }}>Estados (UF)</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            {UFS.slice(0, 10).map((u, i) => (
              <button key={u} className={'toggle' + (i < 3 ? ' on' : '')} style={{ padding: '3px 7px', fontSize: 11 }}>{u}</button>
            ))}
            <button className="toggle" style={{ padding: '3px 7px', fontSize: 11, color: 'var(--text-3)' }}>+6</button>
          </div>

          <div className="label" style={{ marginBottom: 8, marginTop: 18 }}>Categoria</div>
          {[
            { label: 'Particular', color: '#fff', active: true },
            { label: 'Comercial', color: '#e63946' },
            { label: 'Oficial', color: '#003d7a' },
            { label: 'Colecionador', color: '#1a1a20' },
          ].map(c => (
            <label key={c.label} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, padding: '3px 0' }}>
              <input type="checkbox" defaultChecked={c.active} />
              <span style={{ width: 12, height: 12, borderRadius: 2, background: c.color, border: '1px solid rgba(0,0,0,0.15)' }} />
              {c.label}
            </label>
          ))}

          <div className="label" style={{ marginBottom: 8, marginTop: 18 }}>Quantidade</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <input type="range" defaultValue="9" min="1" max="60" style={{ flex: 1, accentColor: 'var(--accent)' }} />
            <span className="mono" style={{ fontSize: 12, fontWeight: 600, minWidth: 22, textAlign: 'right' }}>9</span>
          </div>
        </div>
        <div style={{ padding: 10, borderTop: '1px solid var(--border)' }}>
          <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '8px 0' }}>
            <Icons.Refresh size={12} /> Gerar nova série
          </button>
        </div>
      </div>

      {/* Gallery */}
      <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 8, background: '#fff' }}>
          <span style={{ fontSize: 14, fontWeight: 700 }}>Galeria</span>
          <span className="chip">{plates.length} placas · {selected} selecionadas</span>
          <div style={{ flex: 1 }} />
          <button className="btn btn-sm"><Icons.Check size={11} /> Selecionar tudo</button>
          <button className="btn btn-sm"><Icons.X size={11} /> Limpar</button>
        </div>
        <div style={{ flex: 1, overflow: 'auto', padding: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
            {plates.map((p, i) => (
              <div key={i} style={{
                position: 'relative',
                background: '#fff',
                borderRadius: 'var(--radius)',
                border: p.sel ? '1.5px solid var(--accent)' : '1px solid var(--border)',
                padding: 14,
                boxShadow: p.sel ? '0 0 0 4px var(--accent-soft)' : 'var(--shadow-sm)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
                  <input type="checkbox" defaultChecked={p.sel} style={{ accentColor: 'var(--accent)' }} />
                  <span className="chip" style={{ fontSize: 10, padding: '1px 6px', background: p.type === 'mercosul' ? '#0033a0' : 'var(--surface-2)', color: p.type === 'mercosul' ? '#fff' : 'var(--text-2)' }}>
                    {p.type === 'mercosul' ? 'Mercosul' : 'Antiga'}
                  </span>
                  <span className="chip" style={{ fontSize: 10, padding: '1px 6px' }}>{p.uf}</span>
                  <div style={{ flex: 1 }} />
                  <button className="btn btn-ghost btn-sm" style={{ padding: '3px 4px' }}>
                    <Icons.Refresh size={10} />
                  </button>
                </div>
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  {p.type === 'mercosul'
                    ? <PlateMercosul chars={p.chars} uf={p.uf} cidade={CIDADES[p.uf]} width={250} scale={0.7} />
                    : <PlateAntiga chars={p.chars} uf={p.uf} cidade={CIDADES[p.uf]} width={250} scale={0.7} />
                  }
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bulk actions */}
      <div style={{ borderLeft: '1px solid var(--border)', background: '#fff', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)' }}>
          <span style={{ fontSize: 13, fontWeight: 700 }}>Ações em lote</span>
        </div>
        <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)' }}>
          <div className="label" style={{ marginBottom: 8 }}>Seleção</div>
          <div style={{ background: 'var(--accent-soft)', borderRadius: 'var(--radius-sm)', padding: '10px 12px' }}>
            <div style={{ fontSize: 24, fontWeight: 700, lineHeight: 1, color: 'var(--accent)', fontFamily: 'var(--mono)' }}>{selected}</div>
            <div style={{ fontSize: 11, color: 'var(--accent)', marginTop: 2, opacity: 0.8 }}>placas selecionadas</div>
          </div>
        </div>

        <div style={{ padding: '14px 16px', flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div className="label" style={{ marginBottom: 4 }}>Exportar</div>
          <button className="btn" style={{ width: '100%', justifyContent: 'flex-start' }}><Icons.Download size={12} /> Baixar SVG (cada uma)</button>
          <button className="btn" style={{ width: '100%', justifyContent: 'flex-start' }}><Icons.Download size={12} /> Baixar PNG (cada uma)</button>
          <button className="btn" style={{ width: '100%', justifyContent: 'flex-start' }}><Icons.Download size={12} /> ZIP de todas</button>
          <button className="btn" style={{ width: '100%', justifyContent: 'flex-start' }}><Icons.Hash size={12} /> Copiar lista (CSV)</button>

          <div className="label" style={{ marginBottom: 4, marginTop: 10 }}>Outras ações</div>
          <button className="btn" style={{ width: '100%', justifyContent: 'flex-start' }}><Icons.Refresh size={12} /> Regenerar selecionadas</button>
          <button className="btn" style={{ width: '100%', justifyContent: 'flex-start' }}><Icons.ArrowLeftRight size={12} /> Trocar modelo</button>
          <button className="btn" style={{ width: '100%', justifyContent: 'flex-start', color: 'var(--del)', borderColor: 'var(--del-soft)' }}><Icons.Trash size={12} /> Remover</button>
        </div>

        <div style={{ padding: 10, borderTop: '1px solid var(--border)', fontSize: 11, color: 'var(--text-3)' }}>
          Geração apenas fictícia · não relacionada a placas reais.
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { PlacaV1, PlacaV2, PlacaV3 });
