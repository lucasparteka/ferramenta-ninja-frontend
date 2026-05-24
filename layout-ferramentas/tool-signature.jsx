/* eslint-disable */
// 3 variations of an email signature builder.
// V1: classic split editor + Gmail-like preview
// V2: WYSIWYG inline editing with template rail + refine panel
// V3: wizard multi-step + multi-client preview (Gmail / Outlook / Apple Mail)

// ─── shared data ────────────────────────────────────────────────────────────
const PERSON = {
  name: 'Mariana Soares Castilho',
  role: 'Product Designer Sênior',
  company: 'Nubank',
  email: 'mariana@nubank.com.br',
  phone: '+55 11 98765-4321',
  site: 'marianasoares.design',
  initials: 'MS',
  socials: [
    { kind: 'linkedin', label: 'linkedin.com/in/mcastilho' },
    { kind: 'instagram', label: '@marianadesign' },
    { kind: 'github', label: 'mscastilho' },
  ],
};

function Avatar({ size = 60, accent = '#820AD1', initials = PERSON.initials }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: `linear-gradient(135deg, ${accent}, ${accent}cc)`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: '#fff', fontWeight: 600, fontSize: size * 0.36,
      letterSpacing: '-0.02em',
      flexShrink: 0,
    }}>{initials}</div>
  );
}

function SocialIcon({ kind, size = 12 }) {
  const map = {
    linkedin: <rect x="3" y="3" width="18" height="18" rx="3" fill="currentColor"/>,
    instagram: <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2"/>,
    github: <circle cx="12" cy="12" r="9" fill="currentColor"/>,
    twitter: <path d="M22 5a8 8 0 0 1-2.4.7A4 4 0 0 0 21 3.7a8 8 0 0 1-2.6 1A4 4 0 0 0 12 8.5a11 11 0 0 1-8-4S2 11 8 13c-1.4 1-3 1.3-5 1 2 1.7 4.5 2.5 7 2.5 8.4 0 13-7 13-13z" fill="currentColor"/>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: 'block' }}>
      {map[kind] || map.github}
    </svg>
  );
}

// Compact rendered signature (card style, used widely)
function SignatureCard({ accent = '#820AD1', layout = 'horizontal', showPhoto = true }) {
  if (layout === 'horizontal') {
    return (
      <table cellPadding="0" cellSpacing="0" style={{ borderCollapse: 'collapse', fontFamily: 'Arial, sans-serif', fontSize: 13, color: '#1a1a20', lineHeight: 1.4 }}>
        <tbody>
          <tr>
            {showPhoto && (
              <td style={{ paddingRight: 16, verticalAlign: 'top' }}>
                <Avatar size={64} accent={accent} />
              </td>
            )}
            <td style={{ borderLeft: `3px solid ${accent}`, paddingLeft: 16, verticalAlign: 'top' }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#0f0f12' }}>{PERSON.name}</div>
              <div style={{ fontSize: 12, color: '#4a4a52', marginTop: 1 }}>{PERSON.role} · {PERSON.company}</div>
              <div style={{ height: 8 }} />
              <div style={{ fontSize: 11.5, color: '#4a4a52' }}>
                <span style={{ color: accent, fontWeight: 600 }}>e </span>{PERSON.email}<br/>
                <span style={{ color: accent, fontWeight: 600 }}>t </span>{PERSON.phone}<br/>
                <span style={{ color: accent, fontWeight: 600 }}>w </span>{PERSON.site}
              </div>
              <div style={{ height: 8 }} />
              <div style={{ display: 'flex', gap: 8 }}>
                {PERSON.socials.map(s => (
                  <span key={s.kind} style={{ color: accent }}><SocialIcon kind={s.kind} size={14} /></span>
                ))}
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    );
  }
  return null;
}

// ─── V1 · Editor + preview (Gmail mock) ─────────────────────────────────────
function SignatureV1() {
  const accent = '#820AD1';
  return (
    <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '380px 1fr', background: '#f3f3f4' }}>
      {/* Editor */}
      <div style={{ borderRight: '1px solid var(--border)', background: '#fff', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Icons.Briefcase size={16} />
          <span style={{ fontSize: 14, fontWeight: 700 }}>Assinatura de email</span>
          <div style={{ flex: 1 }} />
          <button className="btn btn-ghost btn-sm" style={{ padding: '4px 6px' }}><Icons.Settings size={12} /></button>
        </div>

        <div style={{ flex: 1, overflow: 'auto', padding: '14px 16px' }}>
          {/* Template selector */}
          <div className="label" style={{ marginBottom: 8 }}>Modelo</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, marginBottom: 16 }}>
            {['Clean', 'Card', 'Mono'].map((t, i) => (
              <button key={t} className={'toggle' + (i === 0 ? ' on' : '')} style={{ justifyContent: 'center', padding: '6px 0', fontSize: 11 }}>{t}</button>
            ))}
          </div>

          <div className="label" style={{ marginBottom: 6 }}>Foto / Logo</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14, padding: 8, border: '1px dashed var(--border-strong)', borderRadius: 'var(--radius-sm)' }}>
            <Avatar size={44} accent={accent} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 600 }}>iniciais.png</div>
              <div style={{ fontSize: 11, color: 'var(--text-3)' }}>auto-gerado · trocar</div>
            </div>
            <button className="btn btn-ghost btn-sm" style={{ padding: '4px 6px' }}><Icons.Upload size={12} /></button>
          </div>

          {/* Fields */}
          {[
            { label: 'Nome completo', val: PERSON.name },
            { label: 'Cargo', val: PERSON.role },
            { label: 'Empresa', val: PERSON.company },
            { label: 'Email', val: PERSON.email },
            { label: 'Telefone', val: PERSON.phone },
            { label: 'Site', val: PERSON.site },
          ].map(f => (
            <div key={f.label} style={{ marginBottom: 10 }}>
              <div className="label" style={{ marginBottom: 4 }}>{f.label}</div>
              <input defaultValue={f.val} style={{
                width: '100%', padding: '8px 10px',
                border: '1px solid var(--border-strong)', borderRadius: 'var(--radius-sm)',
                background: '#fff', fontSize: 12.5,
              }} />
            </div>
          ))}

          {/* Color */}
          <div className="label" style={{ marginBottom: 8, marginTop: 10 }}>Cor de destaque</div>
          <div style={{ display: 'flex', gap: 6, marginBottom: 14 }}>
            {['#820AD1', '#1a1a20', '#22a05a', '#c95a25', '#3265e4', '#e63946'].map((c, i) => (
              <span key={c} style={{
                width: 26, height: 26, borderRadius: 6, background: c,
                boxShadow: i === 0 ? `0 0 0 2px ${c}33, inset 0 0 0 2px #fff` : 'inset 0 0 0 1px rgba(0,0,0,0.08)',
              }} />
            ))}
          </div>

          <div className="label" style={{ marginBottom: 8 }}>Redes sociais</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            {[
              { k: 'linkedin', on: true },
              { k: 'instagram', on: true },
              { k: 'github', on: true },
              { k: 'twitter', on: false },
              { k: 'youtube', on: false },
            ].map(s => (
              <button key={s.k} className={'toggle' + (s.on ? ' on' : '')} style={{ padding: '5px 9px', fontSize: 11, textTransform: 'capitalize' }}>
                <SocialIcon kind={s.k} size={11} /> {s.k}
              </button>
            ))}
          </div>
        </div>

        <div style={{ padding: 12, borderTop: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 6 }}>
          <button className="btn btn-primary" style={{ justifyContent: 'center', padding: '10px 0', fontWeight: 600 }}>
            <Icons.Copy size={14} /> Copiar HTML
          </button>
          <div style={{ display: 'flex', gap: 6 }}>
            <button className="btn" style={{ flex: 1, justifyContent: 'center' }}>
              <Icons.Download size={12} /> .html
            </button>
            <button className="btn" style={{ flex: 1, justifyContent: 'center' }}>
              <Icons.Download size={12} /> PNG
            </button>
          </div>
        </div>
      </div>

      {/* Preview (Gmail-like) */}
      <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <div style={{ padding: '14px 24px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 13, fontWeight: 600 }}>Pré-visualização</span>
          <span className="chip">Gmail · web</span>
          <div style={{ flex: 1 }} />
          <button className="btn btn-sm"><Icons.Eye size={11} /> Modo escuro</button>
          <button className="btn btn-sm"><Icons.Maximize size={11} /> Tela cheia</button>
        </div>

        <div style={{ flex: 1, padding: '0 24px 24px', overflow: 'auto' }}>
          {/* Gmail mock */}
          <div style={{
            background: '#fff', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)',
            border: '1px solid var(--border)', overflow: 'hidden',
          }}>
            {/* Mail header */}
            <div style={{ padding: '14px 22px', borderBottom: '1px solid var(--border)' }}>
              <div style={{ fontSize: 17, fontWeight: 600, color: '#202124' }}>Re: Proposta de redesign — squad onboarding</div>
              <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 10 }}>
                <Avatar size={36} accent={accent} initials="MS" />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, color: '#202124' }}>
                    <strong>Mariana Castilho</strong> &lt;mariana@nubank.com.br&gt;
                  </div>
                  <div style={{ fontSize: 11.5, color: '#5f6368' }}>para João Pereira</div>
                </div>
                <span style={{ fontSize: 11.5, color: '#5f6368' }}>14:32 · há 2 min</span>
              </div>
            </div>
            {/* Mail body */}
            <div style={{ padding: '22px 22px 8px', fontSize: 13.5, lineHeight: 1.5, color: '#202124' }}>
              <p style={{ margin: '0 0 12px' }}>Oi João,</p>
              <p style={{ margin: '0 0 12px' }}>Acabei de revisar o doc do squad — fechado pelo lado de design. Anexei a primeira versão dos fluxos de onboarding pra você passar o olho antes do critique de quinta.</p>
              <p style={{ margin: '0 0 16px' }}>Qualquer coisa, me chama.</p>
              <p style={{ margin: '0 0 22px' }}>Abraço,</p>
            </div>
            {/* Signature */}
            <div style={{ padding: '0 22px 22px' }}>
              <SignatureCard accent={accent} />
            </div>
          </div>

          {/* Status row below preview */}
          <div style={{ display: 'flex', gap: 12, marginTop: 14, fontSize: 11.5, color: 'var(--text-3)' }}>
            <span><Icons.Check size={11} /> 4,2 KB HTML</span>
            <span><Icons.Check size={11} /> compatível Gmail, Outlook, Apple Mail</span>
            <span><Icons.Check size={11} /> imagens inline base64</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── V2 · WYSIWYG inline + template rail + refine panel ─────────────────────
function SignatureV2() {
  const accent = '#22a05a';
  return (
    <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '108px 1fr 280px', background: '#fafafa' }}>
      {/* Template rail */}
      <div style={{ borderRight: '1px solid var(--border)', background: '#fff', padding: 10, display: 'flex', flexDirection: 'column' }}>
        <div className="label" style={{ marginBottom: 8, textAlign: 'center' }}>Modelos</div>
        {[
          { name: 'Card', active: true },
          { name: 'Clean' },
          { name: 'Linhas' },
          { name: 'Mono' },
          { name: 'Foto' },
          { name: 'Banner' },
        ].map(t => (
          <button key={t.name} style={{
            position: 'relative',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            padding: 8, marginBottom: 6,
            borderRadius: 'var(--radius-sm)',
            border: t.active ? '1.5px solid var(--accent)' : '1px solid var(--border)',
            background: t.active ? 'var(--accent-soft)' : '#fff',
          }}>
            {/* Mini thumb */}
            <div style={{ width: 60, height: 38, background: '#fff', borderRadius: 3, border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 3, padding: 4 }}>
              <div style={{ width: 12, height: 12, borderRadius: '50%', background: accent, opacity: 0.8 }} />
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
                <div style={{ height: 3, background: '#1a1a20', borderRadius: 1, width: '90%' }} />
                <div style={{ height: 2, background: '#4a4a52', borderRadius: 1, width: '70%' }} />
                <div style={{ height: 2, background: accent, borderRadius: 1, width: '50%' }} />
              </div>
            </div>
            <span style={{ fontSize: 10, fontWeight: 500, color: t.active ? 'var(--accent)' : 'var(--text-2)' }}>{t.name}</span>
          </button>
        ))}
      </div>

      {/* Stage with editable signature */}
      <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0, position: 'relative' }}>
        <div style={{ padding: '12px 24px', borderBottom: '1px solid var(--border)', background: '#fff', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 13, fontWeight: 600 }}>Editor inline</span>
          <span className="chip">Clique no texto para editar</span>
          <div style={{ flex: 1 }} />
          <button className="btn btn-sm"><Icons.Refresh size={11} /> Restaurar</button>
          <button className="btn btn-primary btn-sm"><Icons.Copy size={11} /> Copiar HTML</button>
        </div>

        <div style={{ flex: 1, overflow: 'auto', padding: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
          {/* Edit affordance */}
          <div style={{ position: 'absolute', top: 70, left: '50%', transform: 'translate(40px, -8px)' }}>
            <div style={{
              background: '#1a1a20', color: '#fff', padding: '4px 8px',
              borderRadius: 6, fontSize: 11, display: 'flex', alignItems: 'center', gap: 6,
              boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
            }}>
              <strong style={{ borderRight: '1px solid rgba(255,255,255,0.2)', paddingRight: 6 }}>B</strong>
              <em style={{ borderRight: '1px solid rgba(255,255,255,0.2)', paddingRight: 6 }}>I</em>
              <u style={{ borderRight: '1px solid rgba(255,255,255,0.2)', paddingRight: 6 }}>U</u>
              <span style={{ opacity: 0.8 }}>link</span>
              <span style={{ width: 1, height: 12, background: 'rgba(255,255,255,0.2)' }} />
              <span style={{ opacity: 0.8, color: '#7bd49a' }}>cor</span>
            </div>
            <div style={{ width: 8, height: 8, background: '#1a1a20', position: 'absolute', bottom: -4, left: 14, transform: 'rotate(45deg)' }} />
          </div>

          {/* Editable signature */}
          <div style={{
            background: '#fff',
            padding: '20px 28px',
            borderRadius: 'var(--radius)',
            boxShadow: 'var(--shadow)',
            border: '1.5px dashed var(--accent)',
            outline: '6px solid var(--accent-soft)',
            position: 'relative',
          }}>
            <SignatureCard accent={accent} />
            {/* Edit corner pin */}
            <span style={{
              position: 'absolute', top: -10, right: -10,
              background: 'var(--accent)', color: '#fff', borderRadius: 'var(--radius-sm)',
              padding: '3px 8px', fontSize: 10, fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase',
            }}>editando</span>
          </div>
        </div>

        <div style={{ padding: '10px 24px', borderTop: '1px solid var(--border)', background: '#fff', display: 'flex', alignItems: 'center', gap: 12, fontSize: 11.5, color: 'var(--text-3)' }}>
          <span><Icons.Check size={11} /> 6 campos preenchidos</span>
          <span>·</span>
          <span><Icons.Check size={11} /> 3 redes ativas</span>
          <div style={{ flex: 1 }} />
          <span>auto-save · há 4s</span>
        </div>
      </div>

      {/* Refine */}
      <div style={{ borderLeft: '1px solid var(--border)', background: '#fff', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)' }}>
          <span style={{ fontSize: 13, fontWeight: 700 }}>Refinar</span>
        </div>
        <div style={{ flex: 1, overflow: 'auto', padding: '14px 16px' }}>
          <div className="label" style={{ marginBottom: 8 }}>Cor de destaque</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 5, marginBottom: 16 }}>
            {['#22a05a', '#820AD1', '#1a1a20', '#c95a25', '#3265e4', '#e63946'].map((c, i) => (
              <span key={c} style={{
                aspectRatio: '1', borderRadius: 4, background: c,
                boxShadow: i === 0 ? `0 0 0 2px ${c}55, inset 0 0 0 2px #fff` : 'inset 0 0 0 1px rgba(0,0,0,0.08)',
              }} />
            ))}
          </div>

          <div className="label" style={{ marginBottom: 8 }}>Tipografia</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginBottom: 16 }}>
            {['Arial · seguro', 'Helvetica', 'Inter (fallback)', 'Georgia · serifa'].map((f, i) => (
              <button key={f} className={'toggle' + (i === 0 ? ' on' : '')} style={{ justifyContent: 'flex-start', fontSize: 11.5 }}>{f}</button>
            ))}
          </div>

          <div className="label" style={{ marginBottom: 8 }}>Tamanho da foto</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <input type="range" min="40" max="100" defaultValue="64" style={{ flex: 1, accentColor: 'var(--accent)' }} />
            <span className="mono" style={{ fontSize: 11, minWidth: 28, textAlign: 'right' }}>64px</span>
          </div>

          <div className="label" style={{ marginBottom: 8 }}>Layout</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 5, marginBottom: 16 }}>
            {['Horizontal', 'Vertical', 'Compacto'].map((l, i) => (
              <button key={l} className={'toggle' + (i === 0 ? ' on' : '')} style={{ justifyContent: 'center', fontSize: 11, padding: '5px 0' }}>{l}</button>
            ))}
          </div>

          <div className="label" style={{ marginBottom: 8 }}>Divisor lateral</div>
          <div style={{ display: 'flex', gap: 5, marginBottom: 16 }}>
            {[
              { l: 'Linha', w: 3 },
              { l: 'Pontos', w: 1, style: 'dotted' },
              { l: 'Nenhum', off: true },
            ].map(d => (
              <button key={d.l} className={'toggle' + (d.l === 'Linha' ? ' on' : '')} style={{ flex: 1, justifyContent: 'center', fontSize: 11 }}>{d.l}</button>
            ))}
          </div>

          <div className="label" style={{ marginBottom: 8 }}>Mostrar</div>
          {['Foto / Logo', 'Telefone', 'Site', 'Redes sociais', 'Disclaimer legal'].map((s, i) => (
            <label key={s} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, padding: '4px 0' }}>
              <input type="checkbox" defaultChecked={i < 4} style={{ accentColor: 'var(--accent)' }} /> {s}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── V3 · Wizard + multi-client preview ─────────────────────────────────────
function SignatureV3() {
  const accent = '#3265e4';
  const steps = [
    { label: 'Dados', n: 1, done: true },
    { label: 'Visual', n: 2, done: true },
    { label: 'Foto/Logo', n: 3, done: true },
    { label: 'Exportar', n: 4, active: true },
  ];

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: '#fafafa' }}>
      {/* Stepper */}
      <div style={{ padding: '14px 24px', borderBottom: '1px solid var(--border)', background: '#fff', display: 'flex', alignItems: 'center', gap: 10 }}>
        <Icons.Briefcase size={16} />
        <span style={{ fontSize: 14, fontWeight: 700 }}>Criar assinatura</span>
        <div style={{ flex: 1 }} />
        {steps.map((s, i) => (
          <React.Fragment key={s.n}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{
                width: 22, height: 22, borderRadius: '50%',
                background: s.active ? 'var(--accent)' : s.done ? 'var(--add)' : 'var(--surface-2)',
                color: s.active || s.done ? '#fff' : 'var(--text-3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 11, fontWeight: 700,
              }}>
                {s.done && !s.active ? <Icons.Check size={11} /> : s.n}
              </span>
              <span style={{
                fontSize: 12.5, fontWeight: s.active ? 700 : 500,
                color: s.active ? 'var(--text)' : 'var(--text-3)',
              }}>{s.label}</span>
            </div>
            {i < steps.length - 1 && <div style={{ width: 32, height: 1, background: 'var(--border-strong)' }} />}
          </React.Fragment>
        ))}
      </div>

      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '240px 1fr 300px', minHeight: 0 }}>
        {/* Left: completed summary */}
        <div style={{ borderRight: '1px solid var(--border)', background: '#fff', padding: 16, overflow: 'auto' }}>
          <div className="label" style={{ marginBottom: 10 }}>Resumo</div>

          {[
            { step: 'Dados', items: [
              { k: 'Nome', v: PERSON.name },
              { k: 'Cargo', v: PERSON.role },
              { k: 'Empresa', v: PERSON.company },
              { k: 'Email', v: PERSON.email },
              { k: 'Telefone', v: PERSON.phone },
            ]},
            { step: 'Visual', items: [
              { k: 'Modelo', v: 'Card horizontal' },
              { k: 'Cor', v: <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><span style={{ width: 9, height: 9, borderRadius: 2, background: accent }} /> Azul</span> },
              { k: 'Fonte', v: 'Arial' },
            ]},
            { step: 'Foto/Logo', items: [
              { k: 'Foto', v: <Avatar size={20} accent={accent} initials="MS" /> },
              { k: 'Logo', v: 'Nubank · oficial' },
            ]},
          ].map(g => (
            <div key={g.step} style={{ marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                <Icons.Check size={11} />
                <span style={{ fontSize: 11.5, fontWeight: 700 }}>{g.step}</span>
                <div style={{ flex: 1 }} />
                <button style={{ fontSize: 10, color: 'var(--text-3)', textDecoration: 'underline' }}>editar</button>
              </div>
              {g.items.map((it, j) => (
                <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, padding: '2px 0', color: 'var(--text-2)' }}>
                  <span style={{ color: 'var(--text-3)', minWidth: 56 }}>{it.k}</span>
                  <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{it.v}</span>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Center: previews on multiple clients */}
        <div style={{ overflow: 'auto', padding: 18, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Gmail */}
          <div style={{ background: '#fff', borderRadius: 'var(--radius)', border: '1px solid var(--border)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', background: '#f6f8fc', borderBottom: '1px solid var(--border)' }}>
              <span style={{ width: 18, height: 18, borderRadius: 3, background: '#ea4335', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 10 }}>M</span>
              <span style={{ fontSize: 12, fontWeight: 600 }}>Gmail · web</span>
              <span className="chip" style={{ marginLeft: 8, fontSize: 10, padding: '1px 6px' }}>HTML</span>
              <div style={{ flex: 1 }} />
              <Icons.Check size={11} /><span style={{ fontSize: 11, color: 'var(--add)' }}>Renderiza ok</span>
            </div>
            <div style={{ padding: 16 }}>
              <SignatureCard accent={accent} />
            </div>
          </div>

          {/* Outlook */}
          <div style={{ background: '#fff', borderRadius: 'var(--radius)', border: '1px solid var(--border)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', background: '#f3f6fa', borderBottom: '1px solid var(--border)' }}>
              <span style={{ width: 18, height: 18, borderRadius: 3, background: '#0078d4', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 10 }}>O</span>
              <span style={{ fontSize: 12, fontWeight: 600 }}>Outlook · desktop</span>
              <span className="chip" style={{ marginLeft: 8, fontSize: 10, padding: '1px 6px' }}>tabela</span>
              <div style={{ flex: 1 }} />
              <Icons.Check size={11} /><span style={{ fontSize: 11, color: 'var(--add)' }}>Renderiza ok</span>
            </div>
            <div style={{ padding: 16 }}>
              <SignatureCard accent={accent} />
            </div>
          </div>

          {/* Apple Mail / iOS */}
          <div style={{ background: '#fff', borderRadius: 'var(--radius)', border: '1px solid var(--border)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', background: '#fafafa', borderBottom: '1px solid var(--border)' }}>
              <span style={{ width: 18, height: 18, borderRadius: 3, background: '#1a1a20', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 10 }}></span>
              <span style={{ fontSize: 12, fontWeight: 600 }}>Apple Mail · iOS</span>
              <span className="chip" style={{ marginLeft: 8, fontSize: 10, padding: '1px 6px' }}>retina</span>
              <div style={{ flex: 1 }} />
              <Icons.Check size={11} /><span style={{ fontSize: 11, color: 'var(--add)' }}>Renderiza ok</span>
            </div>
            <div style={{ padding: 16 }}>
              <SignatureCard accent={accent} />
            </div>
          </div>
        </div>

        {/* Right: export options */}
        <div style={{ borderLeft: '1px solid var(--border)', background: '#fff', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)' }}>
            <span style={{ fontSize: 13, fontWeight: 700 }}>Exportar</span>
            <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>Pronto para usar em qualquer cliente</div>
          </div>

          <div style={{ flex: 1, overflow: 'auto', padding: '14px 16px' }}>
            {/* Gmail copy */}
            <div style={{ border: '1.5px solid var(--accent)', background: 'var(--accent-soft)', borderRadius: 'var(--radius)', padding: 12, marginBottom: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                <Icons.Star size={12} />
                <span style={{ fontSize: 12, fontWeight: 700 }}>Recomendado</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text)', marginBottom: 8 }}>HTML inline pronto para colar em Gmail / Outlook / Apple Mail.</div>
              <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                <Icons.Copy size={12} /> Copiar HTML inline
              </button>
            </div>

            <div className="label" style={{ marginBottom: 8 }}>Outras opções</div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {[
                { ic: <Icons.Download size={13} />, primary: 'Baixar como .html', sec: 'arquivo standalone com base64' },
                { ic: <Icons.Download size={13} />, primary: 'Baixar PNG (alta)', sec: '1500 × 320 px · transparente' },
                { ic: <Icons.Download size={13} />, primary: 'Baixar PNG (email)', sec: '600 × 130 px · WebP fallback' },
                { ic: <Icons.Copy size={13} />,     primary: 'Copiar como Markdown', sec: 'compatível Slack, Notion' },
                { ic: <Icons.Hash size={13} />,      primary: 'Link público',         sec: 'edite depois sem reabrir' },
              ].map(o => (
                <button key={o.primary} className="btn" style={{ justifyContent: 'flex-start', padding: '10px 12px', textAlign: 'left' }}>
                  {o.ic}
                  <div style={{ marginLeft: 8 }}>
                    <div style={{ fontSize: 12, fontWeight: 600 }}>{o.primary}</div>
                    <div style={{ fontSize: 10.5, color: 'var(--text-3)', fontWeight: 400 }}>{o.sec}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div style={{ padding: '10px 16px', borderTop: '1px solid var(--border)', display: 'flex', gap: 6 }}>
            <button className="btn btn-sm" style={{ flex: 1 }}><Icons.ArrowLeftRight size={11} /> Voltar</button>
            <button className="btn btn-sm" style={{ flex: 1 }}><Icons.Check size={11} /> Concluir</button>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { SignatureV1, SignatureV2, SignatureV3 });
