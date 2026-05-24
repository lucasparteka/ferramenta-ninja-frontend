/* eslint-disable */
// 3 variations of a resume / CV builder. Light theme, Inter.
// All three share the same fictional RESUME object so previews stay coherent
// across versions.

const RESUME = {
  name: 'Mariana Soares Castilho',
  title: 'Product Designer Sênior',
  email: 'mariana.castilho@email.com',
  phone: '+55 11 98765-4321',
  location: 'São Paulo, SP',
  links: [
    { label: 'linkedin.com/in/mcastilho', url: '#' },
    { label: 'marianasoares.design',     url: '#' },
  ],
  summary:
    'Designer de produto com 8 anos de experiência criando interfaces para SaaS B2B e fintechs. Especializada em sistemas de design escaláveis, pesquisa qualitativa e design ops.',
  experience: [
    {
      role: 'Design Lead', company: 'Nubank', period: '2022 — atual', location: 'Remoto',
      bullets: [
        'Liderança do squad de Design System utilizado por 130+ produtos.',
        'Redução de 40% no tempo de entrega de novas telas via tokens e Figma libraries.',
        'Workshops de design ops com 12 squads, alinhando padrões de pesquisa e handoff.',
      ],
    },
    {
      role: 'Senior Product Designer', company: 'iFood', period: '2019 — 2022', location: 'São Paulo, SP',
      bullets: [
        'Redesign do fluxo de checkout (+18% de conversão em 4 meses).',
        'Mentoria de 4 designers júnior e estruturação de rituais de critique.',
      ],
    },
    {
      role: 'Product Designer', company: 'Resultados Digitais', period: '2017 — 2019', location: 'Florianópolis, SC',
      bullets: [
        'Lançamento do dashboard de marketing automation usado por 8.000+ clientes.',
        'Pesquisa qualitativa com 200+ clientes B2B para roadmap trimestral.',
      ],
    },
  ],
  education: [
    { degree: 'MBA em Gestão de Produto', school: 'ESPM',  year: '2020' },
    { degree: 'Bacharelado em Design',     school: 'UFRGS', year: '2015' },
  ],
  skills: [
    'Design Systems', 'Figma', 'Pesquisa UX', 'Liderança',
    'Workshops', 'Acessibilidade', 'Prototipação', 'Design Ops',
  ],
  languages: [
    { name: 'Português',  level: 'Nativo',         dots: 5 },
    { name: 'Inglês',     level: 'Fluente',        dots: 5 },
    { name: 'Espanhol',   level: 'Intermediário',  dots: 3 },
  ],
};

// ============================================================
// Shared styles + a renderable A4 preview that every variant
// uses (V1 right panel, V2 main canvas, V3 thumbnail dock).
// ============================================================
function ResumeStyles() {
  return (
    <style>{`
      .rb { font-family: var(--font); color: var(--text); background: var(--bg); }
      .rb .pane { background: #fff; border: 1px solid var(--border); border-radius: var(--radius); }
      .rb .pane-flush { background: #fff; border: 1px solid var(--border); }
      .rb .ghostbtn { background: transparent; border: 1px dashed var(--border-strong); border-radius: var(--radius-sm); color: var(--text-3); padding: 7px 10px; font-size: 12px; font-weight: 500; }
      .rb .ghostbtn:hover { background: var(--surface); color: var(--text-2); }
      .rb input.ti, .rb textarea.ti {
        border: 1px solid var(--border);
        background: #fff;
        border-radius: 6px;
        padding: 7px 10px;
        font-size: 13px;
        color: var(--text);
        width: 100%;
        outline: none;
        transition: border-color .12s, box-shadow .12s;
      }
      .rb input.ti:focus, .rb textarea.ti:focus { border-color: var(--accent-border); box-shadow: 0 0 0 3px var(--accent-soft); }
      .rb .field-label { font-size: 11px; font-weight: 600; color: var(--text-3); margin-bottom: 4px; letter-spacing: 0.02em; }

      /* The A4 sheet used by every variant. Width is set inline; height grows. */
      .rb .a4 {
        background: #fff;
        box-shadow: 0 1px 2px rgba(15,15,18,0.04), 0 6px 24px -10px rgba(15,15,18,0.12);
        border: 1px solid var(--border);
        font-family: var(--font);
        color: #1a1a20;
        padding: 36px 40px;
        line-height: 1.45;
      }
      .rb .a4 h1 { font-size: 22px; font-weight: 700; letter-spacing: -0.02em; margin: 0 0 2px; }
      .rb .a4 .role { font-size: 12.5px; color: var(--accent); font-weight: 600; letter-spacing: 0.02em; }
      .rb .a4 .contact { font-size: 10.5px; color: var(--text-2); margin-top: 6px; display: flex; flex-wrap: wrap; gap: 4px 10px; }
      .rb .a4 .sec-title { font-size: 10.5px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--accent); margin: 16px 0 8px; padding-bottom: 4px; border-bottom: 1px solid var(--accent-border); }
      .rb .a4 .exp-row { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
      .rb .a4 .exp-role { font-size: 12px; font-weight: 600; color: #1a1a20; }
      .rb .a4 .exp-meta { font-size: 10.5px; color: var(--text-3); font-variant-numeric: tabular-nums; white-space: nowrap; }
      .rb .a4 .exp-bullets { margin: 4px 0 10px; padding-left: 14px; font-size: 10.5px; color: var(--text-2); }
      .rb .a4 .exp-bullets li { margin-bottom: 2px; }
      .rb .a4 .summary { font-size: 11px; color: var(--text-2); }
      .rb .a4 .skills-wrap { display: flex; flex-wrap: wrap; gap: 4px; }
      .rb .a4 .skill-chip { font-size: 10px; padding: 2px 7px; border-radius: 999px; background: var(--surface-2); color: var(--text-2); }

      /* Template variants for V2 preview */
      .rb .a4.tpl-editorial { font-family: 'Iowan Old Style', Georgia, serif; }
      .rb .a4.tpl-editorial h1 { font-size: 26px; letter-spacing: -0.03em; }
      .rb .a4.tpl-editorial .role { color: #1a1a20; font-style: italic; font-weight: 500; }
      .rb .a4.tpl-editorial .sec-title { color: #1a1a20; border-color: #1a1a20; }
      .rb .a4.tpl-compact { padding: 28px 32px; }
      .rb .a4.tpl-compact h1 { font-size: 18px; }
      .rb .a4.tpl-compact .sec-title { font-size: 9.5px; margin: 10px 0 6px; }

      .rb .dot { width: 6px; height: 6px; border-radius: 50%; }
      .rb .pulse-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--add); box-shadow: 0 0 0 0 rgba(34,160,90,0.6); animation: rbPulse 2s infinite; }
      @keyframes rbPulse {
        0%   { box-shadow: 0 0 0 0 rgba(34,160,90,0.6); }
        70%  { box-shadow: 0 0 0 8px rgba(34,160,90,0); }
        100% { box-shadow: 0 0 0 0 rgba(34,160,90,0); }
      }

      /* Avatar */
      .rb .avatar { display: inline-flex; align-items: center; justify-content: center; background: var(--accent-soft); color: var(--accent); border-radius: 50%; font-weight: 600; }

      /* Accordion (V1) */
      .rb .acc { border-bottom: 1px solid var(--border); }
      .rb .acc:last-child { border-bottom: none; }
      .rb .acc-head { display: flex; align-items: center; gap: 8px; padding: 10px 0; cursor: default; }
      .rb .acc-title { font-size: 12.5px; font-weight: 600; color: var(--text); flex: 1; display: flex; align-items: center; gap: 8px; }
      .rb .acc-meta  { font-size: 11px; color: var(--text-3); font-variant-numeric: tabular-nums; }

      /* Card block (V3) */
      .rb .block { background: #fff; border: 1px solid var(--border); border-radius: var(--radius); padding: 14px 16px; }
      .rb .block-head { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }
      .rb .block-title { font-size: 13px; font-weight: 600; color: var(--text); flex: 1; }
      .rb .block-meta  { font-size: 11px; color: var(--text-3); font-variant-numeric: tabular-nums; }

      /* WYSIWYG hover affordance (V2) */
      .rb .edit-zone { position: relative; border-radius: 4px; padding: 2px 4px; margin: 0 -4px; transition: background .15s, box-shadow .15s; }
      .rb .edit-zone:hover { background: var(--accent-soft); box-shadow: 0 0 0 1px var(--accent-border); }
      .rb .edit-zone.editing { background: #fff; box-shadow: 0 0 0 2px var(--accent); }

      /* Template thumbnail (V2 rail / V3 list) */
      .rb .tpl-thumb { border: 1px solid var(--border); border-radius: var(--radius-sm); background: #fff; overflow: hidden; cursor: default; transition: border-color .12s, box-shadow .12s; }
      .rb .tpl-thumb.active { border-color: var(--accent); box-shadow: 0 0 0 2px var(--accent-soft); }
      .rb .tpl-thumb .mini { padding: 6px 7px; }
      .rb .tpl-thumb .mini .l { height: 2px; border-radius: 1px; background: var(--surface-3); margin-bottom: 3px; }
    `}</style>
  );
}

// Crammed A4 preview rendered at any width via `scale` of its natural 480px width.
function A4Sheet({ width = 480, template = 'clean', accent = 'oklch(0.55 0.18 252)' }) {
  // Internal width is fixed; height grows to fit. Caller's `width` scales it down.
  const NATURAL = 480;
  const s = width / NATURAL;
  return (
    <div style={{ width, transformOrigin: 'top left' }}>
      <div className={'a4 tpl-' + template}
        style={{ width: NATURAL, transform: `scale(${s})`, transformOrigin: 'top left', '--accent': accent }}>
        {/* Header */}
        <div>
          <h1>{RESUME.name}</h1>
          <div className="role" style={{ color: accent }}>{RESUME.title.toUpperCase()}</div>
          <div className="contact">
            <span>{RESUME.email}</span><span>·</span>
            <span>{RESUME.phone}</span><span>·</span>
            <span>{RESUME.location}</span>
            {RESUME.links.map((l, i) => (
              <React.Fragment key={l.label}><span>·</span><span style={{ color: accent }}>{l.label}</span></React.Fragment>
            ))}
          </div>
        </div>

        <div className="sec-title" style={{ color: accent, borderBottomColor: accent }}>Resumo</div>
        <div className="summary">{RESUME.summary}</div>

        <div className="sec-title" style={{ color: accent, borderBottomColor: accent }}>Experiência</div>
        {RESUME.experience.map((e) => (
          <div key={e.company} style={{ marginBottom: 6 }}>
            <div className="exp-row">
              <div className="exp-role">{e.role} · <span style={{ color: 'var(--text-2)', fontWeight: 500 }}>{e.company}</span></div>
              <div className="exp-meta">{e.period}</div>
            </div>
            <ul className="exp-bullets">{e.bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>
          </div>
        ))}

        <div style={{ display: 'flex', gap: 22, marginTop: 6 }}>
          <div style={{ flex: 1 }}>
            <div className="sec-title" style={{ color: accent, borderBottomColor: accent }}>Educação</div>
            {RESUME.education.map((ed) => (
              <div key={ed.school} style={{ marginBottom: 4 }}>
                <div style={{ fontSize: 11, fontWeight: 600 }}>{ed.degree}</div>
                <div style={{ fontSize: 10.5, color: 'var(--text-3)' }}>{ed.school} · {ed.year}</div>
              </div>
            ))}
            <div className="sec-title" style={{ color: accent, borderBottomColor: accent }}>Idiomas</div>
            {RESUME.languages.map((l) => (
              <div key={l.name} style={{ fontSize: 10.5, marginBottom: 2, display: 'flex', justifyContent: 'space-between' }}>
                <span>{l.name}</span><span style={{ color: 'var(--text-3)' }}>{l.level}</span>
              </div>
            ))}
          </div>
          <div style={{ flex: 1 }}>
            <div className="sec-title" style={{ color: accent, borderBottomColor: accent }}>Habilidades</div>
            <div className="skills-wrap">
              {RESUME.skills.map((s) => <span key={s} className="skill-chip">{s}</span>)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// V1 — Split clássico + toolbar
// Sidebar form (accordion) + A4 preview with zoom & paging
// ============================================================
function ResumeV1() {
  return (
    <div className="rb tool" style={{ height: '100%', display: 'flex', flexDirection: 'column', background: 'var(--bg)' }}>
      <ResumeStyles />
      {/* Top toolbar */}
      <div style={{ height: 52, padding: '0 18px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: '1px solid var(--border)', background: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 26, height: 26, background: 'var(--accent)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 13 }}>R</div>
          <div style={{ fontSize: 13.5, fontWeight: 600 }}>Construtor de currículo</div>
          <span style={{ fontSize: 11.5, color: 'var(--text-3)' }}>Mariana Soares Castilho · v3</span>
        </div>
        <div style={{ flex: 1 }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span className="chip"><span className="pulse-dot" />Salvo automaticamente</span>
        </div>
        <div className="divider divider-v" style={{ height: 24 }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span className="label" style={{ fontSize: 10 }}>Modelo</span>
          <button className="btn btn-sm">Clássico <Icons.Chevron size={11} /></button>
          <span className="label" style={{ fontSize: 10, marginLeft: 4 }}>Cor</span>
          <div style={{ display: 'flex', gap: 4 }}>
            {['#3265e4', '#1a1a20', '#22a05a', '#c95a25'].map((c, i) => (
              <span key={c} style={{ width: 16, height: 16, borderRadius: 4, background: c, boxShadow: i === 0 ? '0 0 0 2px var(--accent-soft), inset 0 0 0 1.5px #fff' : 'inset 0 0 0 1px rgba(0,0,0,0.08)' }} />
            ))}
          </div>
          <span className="label" style={{ fontSize: 10, marginLeft: 4 }}>Fonte</span>
          <button className="btn btn-sm">Inter <Icons.Chevron size={11} /></button>
        </div>
        <div className="divider divider-v" style={{ height: 24 }} />
        <button className="btn btn-sm"><Icons.Eye size={12} /> Visualizar</button>
        <button className="btn btn-primary btn-sm"><Icons.Download size={12} /> Exportar PDF</button>
      </div>

      {/* Body */}
      <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
        {/* Left: form sidebar */}
        <div style={{ width: 380, borderRight: '1px solid var(--border)', background: '#fff', display: 'flex', flexDirection: 'column' }}>
          {/* Sidebar tabs */}
          <div style={{ height: 38, padding: '0 14px', display: 'flex', alignItems: 'center', gap: 18, borderBottom: '1px solid var(--border)', fontSize: 12, fontWeight: 500 }}>
            <span style={{ color: 'var(--text)', borderBottom: '2px solid var(--accent)', height: '100%', display: 'flex', alignItems: 'center', paddingTop: 2 }}>Conteúdo</span>
            <span style={{ color: 'var(--text-3)' }}>Estilo</span>
            <span style={{ color: 'var(--text-3)' }}>Configurações</span>
            <div style={{ flex: 1 }} />
            <button className="btn btn-ghost btn-sm" style={{ padding: '3px 6px' }}><Icons.Plus size={12} /></button>
          </div>

          {/* Accordion */}
          <div style={{ flex: 1, overflow: 'auto', padding: '0 14px' }}>
            {/* Dados pessoais — expanded */}
            <div className="acc">
              <div className="acc-head">
                <Icons.Chevron size={11} style={{ transform: 'rotate(90deg)' }} />
                <div className="acc-title"><Icons.Users size={13} />Dados pessoais</div>
                <span className="acc-meta">7 campos</span>
              </div>
              <div style={{ padding: '4px 0 14px', display: 'grid', gridTemplateColumns: '64px 1fr', gap: 12, alignItems: 'start' }}>
                <div className="avatar" style={{ width: 60, height: 60, fontSize: 20 }}>MC</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  <div style={{ gridColumn: '1/-1' }}>
                    <div className="field-label">Nome completo</div>
                    <input className="ti" defaultValue={RESUME.name} />
                  </div>
                  <div style={{ gridColumn: '1/-1' }}>
                    <div className="field-label">Cargo / título</div>
                    <input className="ti" defaultValue={RESUME.title} />
                  </div>
                  <div>
                    <div className="field-label">E-mail</div>
                    <input className="ti" defaultValue={RESUME.email} />
                  </div>
                  <div>
                    <div className="field-label">Telefone</div>
                    <input className="ti" defaultValue={RESUME.phone} />
                  </div>
                  <div>
                    <div className="field-label">Cidade / UF</div>
                    <input className="ti" defaultValue={RESUME.location} />
                  </div>
                  <div>
                    <div className="field-label">Site / portfólio</div>
                    <input className="ti" defaultValue="marianasoares.design" />
                  </div>
                </div>
              </div>
            </div>

            {/* Resumo — expanded */}
            <div className="acc">
              <div className="acc-head">
                <Icons.Chevron size={11} style={{ transform: 'rotate(90deg)' }} />
                <div className="acc-title"><Icons.Sparkle size={13} />Resumo profissional</div>
                <span className="acc-meta">142/200</span>
              </div>
              <div style={{ padding: '0 0 14px' }}>
                <textarea className="ti" rows={4} defaultValue={RESUME.summary} style={{ resize: 'vertical', minHeight: 76, fontSize: 12 }} />
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 6, fontSize: 11, color: 'var(--text-3)' }}>
                  <Icons.Bolt size={12} style={{ color: 'var(--accent)' }} />
                  <span>Sugestão IA: destacar "design ops" no início</span>
                </div>
              </div>
            </div>

            {/* Experiência — expanded with one expanded card */}
            <div className="acc">
              <div className="acc-head">
                <Icons.Chevron size={11} style={{ transform: 'rotate(90deg)' }} />
                <div className="acc-title"><Icons.Briefcase size={13} />Experiência</div>
                <span className="acc-meta">3 itens</span>
              </div>
              <div style={{ padding: '0 0 8px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                {RESUME.experience.map((e, i) => (
                  <div key={e.company} style={{ border: '1px solid var(--border)', borderRadius: 8, padding: '10px 12px', background: i === 0 ? 'var(--surface)' : '#fff' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <div style={{ flex: 1, fontSize: 12, fontWeight: 600 }}>{e.role}</div>
                      <Icons.Chevron size={10} style={{ transform: i === 0 ? 'rotate(90deg)' : 'rotate(0deg)', color: 'var(--text-3)' }} />
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2 }}>{e.company} · {e.period}</div>
                    {i === 0 && (
                      <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
                        {e.bullets.map((b, j) => (
                          <div key={j} style={{ display: 'flex', gap: 6, alignItems: 'flex-start', fontSize: 11.5, color: 'var(--text-2)' }}>
                            <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--text-3)', marginTop: 6, flexShrink: 0 }} />
                            <span style={{ flex: 1 }}>{b}</span>
                          </div>
                        ))}
                        <button className="ghostbtn" style={{ alignSelf: 'flex-start', padding: '4px 8px', fontSize: 11 }}>+ Adicionar bullet</button>
                      </div>
                    )}
                  </div>
                ))}
                <button className="ghostbtn"><Icons.Plus size={12} /> Adicionar experiência</button>
              </div>
            </div>

            {/* Collapsed accordions */}
            {[
              { icon: <Icons.Coffee size={13} />, title: 'Educação',       meta: '2 itens' },
              { icon: <Icons.Star   size={13} />, title: 'Habilidades',     meta: '8 chips' },
              { icon: <Icons.Users  size={13} />, title: 'Idiomas',         meta: '3 idiomas' },
              { icon: <Icons.Plus   size={13} />, title: 'Projetos',        meta: 'opcional' },
              { icon: <Icons.Plus   size={13} />, title: 'Cursos & certificações', meta: 'opcional' },
            ].map((row) => (
              <div className="acc" key={row.title}>
                <div className="acc-head">
                  <Icons.Chevron size={11} />
                  <div className="acc-title">{row.icon}{row.title}</div>
                  <span className="acc-meta">{row.meta}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: preview area */}
        <div style={{ flex: 1, background: 'var(--surface-2)', display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          {/* Preview toolbar */}
          <div style={{ height: 38, padding: '0 14px', display: 'flex', alignItems: 'center', gap: 8, borderBottom: '1px solid var(--border)', background: '#fff', fontSize: 12 }}>
            <button className="btn btn-ghost btn-sm" style={{ padding: '4px 6px' }}><Icons.ArrowDown size={12} style={{ transform: 'rotate(90deg)' }} /></button>
            <span className="mono" style={{ fontSize: 12, color: 'var(--text-2)' }}>1 / 2</span>
            <button className="btn btn-ghost btn-sm" style={{ padding: '4px 6px' }}><Icons.ArrowDown size={12} style={{ transform: 'rotate(-90deg)' }} /></button>
            <div className="divider divider-v" style={{ height: 18, marginLeft: 4 }} />
            <button className="btn btn-ghost btn-sm" style={{ padding: '4px 6px' }}><Icons.Minus size={12} /></button>
            <span className="mono" style={{ fontSize: 12, color: 'var(--text-2)', minWidth: 38, textAlign: 'center' }}>100%</span>
            <button className="btn btn-ghost btn-sm" style={{ padding: '4px 6px' }}><Icons.Plus size={12} /></button>
            <div style={{ flex: 1 }} />
            <span style={{ fontSize: 11, color: 'var(--text-3)' }}>A4 · Retrato · 210 × 297 mm</span>
            <div className="divider divider-v" style={{ height: 18 }} />
            <button className="btn btn-ghost btn-sm"><Icons.Maximize size={12} /></button>
          </div>

          {/* Preview canvas */}
          <div style={{ flex: 1, padding: '24px 24px', overflow: 'auto', display: 'flex', justifyContent: 'center' }}>
            <A4Sheet width={520} template="clean" accent="oklch(0.55 0.18 252)" />
          </div>

          {/* Bottom status */}
          <div style={{ height: 30, padding: '0 14px', display: 'flex', alignItems: 'center', gap: 12, borderTop: '1px solid var(--border)', background: '#fff', fontSize: 11, color: 'var(--text-3)' }}>
            <span>2 páginas</span><span>·</span>
            <span>514 palavras</span><span>·</span>
            <span style={{ color: 'var(--add)' }}><Icons.Check size={11} /> ATS-friendly</span>
            <div style={{ flex: 1 }} />
            <span><Icons.Clock size={11} /> Última edição há 2s</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// V2 — WYSIWYG inline edit + thumbnail rail
// User edits directly on the A4. Templates on a left rail.
// Right panel: refine controls (color, font, spacing, layout).
// ============================================================
function ResumeV2() {
  const templates = [
    { id: 'clean',     name: 'Clássico'  },
    { id: 'editorial', name: 'Editorial' },
    { id: 'compact',   name: 'Compacto'  },
    { id: 'tech',      name: 'Tech'      },
    { id: 'bold',      name: 'Bold'      },
    { id: 'minimal',   name: 'Minimal'   },
  ];

  return (
    <div className="rb tool" style={{ height: '100%', display: 'flex', flexDirection: 'column', background: 'var(--bg)' }}>
      <ResumeStyles />

      {/* Slim top bar */}
      <div style={{ height: 44, padding: '0 16px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: '1px solid var(--border)', background: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 22, height: 22, background: 'var(--accent)', borderRadius: 5, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 11 }}>R</div>
          <span style={{ fontSize: 12.5, fontWeight: 600 }}>Currículo Mariana</span>
          <span className="chip"><span className="pulse-dot" />Salvo há 2s</span>
        </div>
        <div style={{ flex: 1 }} />
        <span style={{ fontSize: 11, color: 'var(--text-3)' }}>Clique em qualquer texto para editar</span>
        <div className="divider divider-v" style={{ height: 22 }} />
        <button className="btn btn-sm"><Icons.History size={12} /> Versões</button>
        <button className="btn btn-sm"><Icons.Eye size={12} /> Pré-visualizar</button>
        <button className="btn btn-primary btn-sm"><Icons.Download size={12} /> Exportar PDF</button>
      </div>

      {/* Body */}
      <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
        {/* Left rail: template thumbnails */}
        <div style={{ width: 104, borderRight: '1px solid var(--border)', background: '#fff', padding: '12px 10px', display: 'flex', flexDirection: 'column', gap: 8, overflow: 'auto' }}>
          <div className="label" style={{ fontSize: 10, padding: '0 2px' }}>Modelos</div>
          {templates.map((t, i) => (
            <div key={t.id} className={'tpl-thumb' + (i === 1 ? ' active' : '')} style={{ padding: 4 }}>
              <div className="mini" style={{
                background: t.id === 'editorial' ? '#fdfaf2'
                  : t.id === 'tech' ? '#0f1117'
                  : t.id === 'bold' ? '#fff'
                  : '#fff',
                color: t.id === 'tech' ? '#fff' : '#1a1a20',
                height: 84, padding: 7, borderRadius: 3, display: 'flex', flexDirection: 'column'
              }}>
                <div style={{ fontSize: 7, fontWeight: 700, marginBottom: 2, color: t.id === 'editorial' ? '#1a1a20' : t.id === 'tech' ? '#fff' : t.id === 'bold' ? 'var(--accent)' : '#1a1a20', fontFamily: t.id === 'editorial' ? 'Iowan Old Style, Georgia, serif' : 'inherit' }}>Mariana Soares</div>
                <div style={{ height: 1, background: t.id === 'tech' ? '#3a3f4d' : 'var(--surface-3)', marginBottom: 4 }} />
                <div className="l" /><div className="l" style={{ width: '70%' }} /><div className="l" /><div className="l" style={{ width: '60%' }} />
              </div>
              <div style={{ fontSize: 10, fontWeight: 500, padding: '4px 2px 2px', color: i === 1 ? 'var(--accent)' : 'var(--text-2)' }}>{t.name}</div>
            </div>
          ))}
        </div>

        {/* Center: live A4 canvas */}
        <div style={{ flex: 1, background: 'var(--surface-2)', overflow: 'auto', display: 'flex', justifyContent: 'center', padding: '24px 28px' }}>
          <div style={{ position: 'relative' }}>
            {/* Floating page tabs */}
            <div style={{ position: 'absolute', top: -12, right: 0, display: 'flex', gap: 4 }}>
              <span style={{ fontSize: 10, padding: '3px 8px', borderRadius: 999, background: 'var(--accent-soft)', color: 'var(--accent)', fontWeight: 600 }}>Pág 1</span>
              <span style={{ fontSize: 10, padding: '3px 8px', borderRadius: 999, background: '#fff', color: 'var(--text-3)', border: '1px solid var(--border)', fontWeight: 500 }}>Pág 2</span>
            </div>

            {/* The editable A4 (editorial template, accent matching) */}
            <div className="a4 tpl-editorial" style={{ width: 560, '--accent': '#1a1a20' }}>
              <div className="edit-zone editing">
                <h1 style={{ fontFamily: 'Iowan Old Style, Georgia, serif' }}>{RESUME.name}</h1>
              </div>
              <div className="edit-zone" style={{ fontStyle: 'italic', fontSize: 13, color: '#1a1a20', fontFamily: 'Iowan Old Style, Georgia, serif' }}>{RESUME.title}</div>
              <div className="edit-zone contact" style={{ fontFamily: 'Inter, system-ui, sans-serif', marginTop: 8 }}>
                <span>{RESUME.email}</span><span>·</span><span>{RESUME.phone}</span><span>·</span><span>{RESUME.location}</span>
                <span>·</span><span style={{ color: '#1a1a20', fontWeight: 600 }}>{RESUME.links[1].label}</span>
              </div>

              <div className="sec-title" style={{ color: '#1a1a20', borderBottomColor: '#1a1a20' }}>Resumo</div>
              <div className="edit-zone summary" style={{ fontFamily: 'Iowan Old Style, Georgia, serif', fontSize: 12 }}>{RESUME.summary}</div>

              <div className="sec-title" style={{ color: '#1a1a20', borderBottomColor: '#1a1a20' }}>Experiência</div>
              {RESUME.experience.map((e, i) => (
                <div key={e.company} style={{ marginBottom: 8 }}>
                  <div className="exp-row">
                    <div className="edit-zone exp-role" style={{ fontFamily: 'Iowan Old Style, Georgia, serif' }}>
                      {e.role} · <span style={{ fontWeight: 500, fontStyle: 'italic' }}>{e.company}</span>
                    </div>
                    <div className="exp-meta">{e.period}</div>
                  </div>
                  <ul className="exp-bullets" style={{ fontFamily: 'Iowan Old Style, Georgia, serif' }}>
                    {e.bullets.map((b, j) => <li key={j}><span className="edit-zone">{b}</span></li>)}
                  </ul>
                </div>
              ))}

              <div style={{ display: 'flex', gap: 24, marginTop: 4 }}>
                <div style={{ flex: 1 }}>
                  <div className="sec-title" style={{ color: '#1a1a20', borderBottomColor: '#1a1a20' }}>Educação</div>
                  {RESUME.education.map((ed) => (
                    <div key={ed.school} style={{ marginBottom: 6, fontFamily: 'Iowan Old Style, Georgia, serif' }}>
                      <div style={{ fontSize: 11.5, fontWeight: 600 }} className="edit-zone">{ed.degree}</div>
                      <div style={{ fontSize: 10.5, color: 'var(--text-3)' }}>{ed.school} · {ed.year}</div>
                    </div>
                  ))}
                </div>
                <div style={{ flex: 1 }}>
                  <div className="sec-title" style={{ color: '#1a1a20', borderBottomColor: '#1a1a20' }}>Habilidades</div>
                  <div className="skills-wrap">
                    {RESUME.skills.map((s) => <span key={s} className="skill-chip">{s}</span>)}
                  </div>
                </div>
              </div>
            </div>

            {/* Inline edit pop-tip (faux floating toolbar on hover) */}
            <div style={{ position: 'absolute', top: 36, left: 56, transform: 'translateY(-100%)', background: '#1a1a20', color: '#fff', padding: '5px 8px', borderRadius: 6, fontSize: 11, display: 'flex', alignItems: 'center', gap: 8, boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>
              <span style={{ fontWeight: 600 }}>B</span>
              <span style={{ fontStyle: 'italic' }}>I</span>
              <span style={{ textDecoration: 'underline' }}>U</span>
              <div style={{ width: 1, height: 12, background: 'rgba(255,255,255,0.2)' }} />
              <Icons.Sparkle size={12} />
              <span style={{ opacity: 0.7 }}>Reescrever</span>
            </div>
          </div>
        </div>

        {/* Right: refine panel */}
        <div style={{ width: 240, borderLeft: '1px solid var(--border)', background: '#fff', padding: 14, display: 'flex', flexDirection: 'column', gap: 16, overflow: 'auto' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>Refinar</div>
              <span style={{ fontSize: 10.5, color: 'var(--text-3)' }}>Modelo: Editorial</span>
            </div>
          </div>

          <div>
            <div className="field-label">Cor de destaque</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 5 }}>
              {['#1a1a20', '#3265e4', '#22a05a', '#c95a25', '#7c3aed', '#0891b2', '#db2777', '#475569'].map((c, i) => (
                <span key={c} style={{ aspectRatio: '1/1', borderRadius: 5, background: c, boxShadow: i === 0 ? '0 0 0 2px var(--accent-soft), inset 0 0 0 1.5px #fff' : 'inset 0 0 0 1px rgba(0,0,0,0.08)' }} />
              ))}
            </div>
          </div>

          <div>
            <div className="field-label">Tipografia</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              {[
                { name: 'Inter',           tag: 'sans',  active: false },
                { name: 'Iowan Old Style', tag: 'serif', active: true  },
                { name: 'Geist Mono',      tag: 'mono',  active: false },
                { name: 'Söhne',           tag: 'sans',  active: false },
              ].map((f) => (
                <div key={f.name} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 8px', border: '1px solid ' + (f.active ? 'var(--accent-border)' : 'var(--border)'), background: f.active ? 'var(--accent-soft)' : '#fff', borderRadius: 6 }}>
                  <span style={{ fontFamily: f.name === 'Iowan Old Style' ? 'Iowan Old Style, Georgia, serif' : f.name === 'Geist Mono' ? 'JetBrains Mono, ui-monospace, monospace' : 'Inter, system-ui', fontSize: 13, fontWeight: 600, flex: 1, color: f.active ? 'var(--accent)' : 'var(--text)' }}>{f.name}</span>
                  <span style={{ fontSize: 10, color: 'var(--text-3)' }}>{f.tag}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 4 }}>
              <div className="field-label" style={{ margin: 0 }}>Densidade</div>
              <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--accent)' }}>Equilibrada</span>
            </div>
            <div style={{ position: 'relative', height: 24 }}>
              <div style={{ position: 'absolute', top: 11, left: 0, right: 0, height: 3, background: 'var(--surface-2)', borderRadius: 999 }} />
              <div style={{ position: 'absolute', top: 11, left: 0, width: '50%', height: 3, background: 'var(--accent)', borderRadius: 999 }} />
              <div style={{ position: 'absolute', top: 4, left: '50%', transform: 'translateX(-50%)', width: 16, height: 16, borderRadius: 8, background: '#fff', border: '1.5px solid var(--accent)', boxShadow: 'var(--shadow-sm)' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--text-4)', marginTop: 2 }}>
              <span>Compacta</span><span>Confortável</span>
            </div>
          </div>

          <div>
            <div className="field-label">Layout</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
              {[
                { name: 'Coluna única', active: true,  d: (<><div style={{ height: 4, background: 'var(--accent)', borderRadius: 1, marginBottom: 3 }}/><div style={{ height: 14, background: 'var(--surface-3)', borderRadius: 1 }}/></>) },
                { name: '70 / 30',       active: false, d: (<div style={{ display: 'flex', gap: 3, height: 18 }}><div style={{ flex: 7, background: 'var(--surface-3)', borderRadius: 1 }}/><div style={{ flex: 3, background: 'var(--accent-soft)', borderRadius: 1 }}/></div>) },
                { name: '30 / 70',       active: false, d: (<div style={{ display: 'flex', gap: 3, height: 18 }}><div style={{ flex: 3, background: 'var(--accent-soft)', borderRadius: 1 }}/><div style={{ flex: 7, background: 'var(--surface-3)', borderRadius: 1 }}/></div>) },
              ].map((l) => (
                <div key={l.name} style={{ padding: 6, border: '1px solid ' + (l.active ? 'var(--accent-border)' : 'var(--border)'), background: l.active ? 'var(--accent-soft)' : '#fff', borderRadius: 6 }}>
                  {l.d}
                  <div style={{ fontSize: 9.5, fontWeight: 500, color: l.active ? 'var(--accent)' : 'var(--text-3)', textAlign: 'center', marginTop: 3 }}>{l.name}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <div className="field-label">Seções visíveis</div>
            {[
              { name: 'Resumo',      on: true  },
              { name: 'Experiência', on: true  },
              { name: 'Educação',    on: true  },
              { name: 'Habilidades', on: true  },
              { name: 'Idiomas',     on: true  },
              { name: 'Projetos',    on: false },
              { name: 'Cursos',      on: false },
            ].map((sec) => (
              <div key={sec.name} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 0', fontSize: 12 }}>
                <span style={{ width: 22, height: 13, borderRadius: 7, background: sec.on ? 'var(--accent)' : 'var(--surface-3)', position: 'relative', transition: 'background .12s' }}>
                  <span style={{ position: 'absolute', top: 1.5, left: sec.on ? 11 : 1.5, width: 10, height: 10, borderRadius: '50%', background: '#fff', boxShadow: '0 1px 2px rgba(0,0,0,0.15)' }} />
                </span>
                <span style={{ flex: 1, color: sec.on ? 'var(--text)' : 'var(--text-3)' }}>{sec.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// V3 — Bento de blocos editáveis + thumbnail-dock + galeria de templates
// Foco em "content-first" — cada seção é um bloco; preview pinned à direita.
// ============================================================
function ResumeV3() {
  return (
    <div className="rb tool" style={{ height: '100%', display: 'flex', flexDirection: 'column', background: 'var(--bg)' }}>
      <ResumeStyles />

      {/* Top header */}
      <div style={{ padding: '14px 22px 12px', borderBottom: '1px solid var(--border)', background: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: '-0.01em' }}>Construa seu currículo</div>
            <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 2 }}>Mariana Soares Castilho · 7 seções · 514 palavras</div>
          </div>
          <div style={{ flex: 1 }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span className="chip"><span className="pulse-dot" />Salvo</span>
            <button className="btn btn-sm"><Icons.History size={12} /></button>
            <button className="btn btn-sm"><Icons.Eye size={12} /> Visualizar</button>
            <button className="btn btn-primary btn-sm"><Icons.Download size={12} /> Exportar PDF</button>
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
        {/* Left/center: editable blocks (scrollable) */}
        <div style={{ flex: 1, padding: '18px 22px', overflow: 'auto', background: 'var(--surface)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 12 }}>
            {/* Dados pessoais — spans both columns */}
            <div className="block" style={{ gridColumn: '1/-1', display: 'flex', alignItems: 'center', gap: 14 }}>
              <div className="avatar" style={{ width: 56, height: 56, fontSize: 18 }}>MC</div>
              <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
                <div>
                  <div className="field-label">Nome</div>
                  <input className="ti" defaultValue={RESUME.name} />
                </div>
                <div>
                  <div className="field-label">Cargo</div>
                  <input className="ti" defaultValue={RESUME.title} />
                </div>
                <div>
                  <div className="field-label">Cidade</div>
                  <input className="ti" defaultValue={RESUME.location} />
                </div>
                <div>
                  <div className="field-label">E-mail</div>
                  <input className="ti" defaultValue={RESUME.email} />
                </div>
                <div>
                  <div className="field-label">Telefone</div>
                  <input className="ti" defaultValue={RESUME.phone} />
                </div>
                <div>
                  <div className="field-label">LinkedIn</div>
                  <input className="ti" defaultValue={RESUME.links[0].label} />
                </div>
              </div>
            </div>

            {/* Resumo */}
            <div className="block" style={{ gridColumn: '1/-1' }}>
              <div className="block-head">
                <Icons.Sparkle size={14} style={{ color: 'var(--accent)' }} />
                <div className="block-title">Resumo profissional</div>
                <button className="btn btn-ghost btn-sm" style={{ padding: '3px 7px', fontSize: 11 }}><Icons.Bolt size={11} style={{ color: 'var(--accent)' }} /> Reescrever com IA</button>
                <span className="block-meta">142/200</span>
              </div>
              <textarea className="ti" defaultValue={RESUME.summary} rows={2} style={{ resize: 'vertical', minHeight: 56, fontSize: 12.5 }} />
            </div>

            {/* Experiência */}
            <div className="block" style={{ gridColumn: '1/-1' }}>
              <div className="block-head">
                <Icons.Briefcase size={14} style={{ color: 'var(--accent)' }} />
                <div className="block-title">Experiência</div>
                <span className="block-meta">3 itens</span>
                <button className="btn btn-sm" style={{ padding: '4px 8px' }}><Icons.Plus size={11} /> Adicionar</button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {RESUME.experience.map((e, i) => (
                  <div key={e.company} style={{ display: 'grid', gridTemplateColumns: '14px 1fr auto', gap: 10, alignItems: 'flex-start' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 4 }}>
                      <span style={{ width: 8, height: 8, borderRadius: '50%', background: i === 0 ? 'var(--accent)' : 'var(--border-strong)' }} />
                      {i < RESUME.experience.length - 1 && <span style={{ flex: 1, width: 1, background: 'var(--border)', marginTop: 4, minHeight: 24 }} />}
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, flexWrap: 'wrap' }}>
                        <span style={{ fontSize: 12.5, fontWeight: 600 }}>{e.role}</span>
                        <span style={{ fontSize: 12, color: 'var(--text-2)' }}>· {e.company}</span>
                        <span style={{ fontSize: 11, color: 'var(--text-3)' }}>· {e.location}</span>
                      </div>
                      <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 1, fontVariantNumeric: 'tabular-nums' }}>{e.period}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--text-2)', marginTop: 4, lineHeight: 1.4 }}>
                        {e.bullets[0]}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 2, opacity: 0.7 }}>
                      <button className="btn btn-ghost btn-sm" style={{ padding: '3px 5px' }}><Icons.ArrowDown size={11} style={{ transform: 'rotate(180deg)' }} /></button>
                      <button className="btn btn-ghost btn-sm" style={{ padding: '3px 5px' }}><Icons.ArrowDown size={11} /></button>
                      <button className="btn btn-ghost btn-sm" style={{ padding: '3px 5px' }}><Icons.Trash size={11} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Habilidades — coluna esquerda */}
            <div className="block">
              <div className="block-head">
                <Icons.Star size={14} style={{ color: 'var(--accent)' }} />
                <div className="block-title">Habilidades</div>
                <span className="block-meta">{RESUME.skills.length}</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                {RESUME.skills.map((s) => (
                  <span key={s} className="chip" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
                    {s} <Icons.X size={10} style={{ opacity: 0.5 }} />
                  </span>
                ))}
                <span className="chip" style={{ background: 'transparent', border: '1px dashed var(--border-strong)', color: 'var(--text-3)' }}>
                  <Icons.Plus size={10} /> Adicionar
                </span>
              </div>
            </div>

            {/* Idiomas — coluna direita */}
            <div className="block">
              <div className="block-head">
                <Icons.Users size={14} style={{ color: 'var(--accent)' }} />
                <div className="block-title">Idiomas</div>
                <span className="block-meta">3</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {RESUME.languages.map((l) => (
                  <div key={l.name} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
                    <span style={{ fontWeight: 500, width: 80 }}>{l.name}</span>
                    <span style={{ color: 'var(--text-3)', flex: 1 }}>{l.level}</span>
                    <span style={{ display: 'flex', gap: 3 }}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <span key={n} style={{ width: 6, height: 6, borderRadius: '50%', background: n <= l.dots ? 'var(--accent)' : 'var(--surface-3)' }} />
                      ))}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Educação */}
            <div className="block">
              <div className="block-head">
                <Icons.Coffee size={14} style={{ color: 'var(--accent)' }} />
                <div className="block-title">Educação</div>
                <span className="block-meta">2 itens</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {RESUME.education.map((ed) => (
                  <div key={ed.school}>
                    <div style={{ fontSize: 12, fontWeight: 600 }}>{ed.degree}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-3)' }}>{ed.school} · {ed.year}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Optional sections */}
            <div className="block" style={{ background: 'transparent', border: '1px dashed var(--border-strong)' }}>
              <div className="block-head" style={{ marginBottom: 4 }}>
                <Icons.Plus size={14} style={{ color: 'var(--text-3)' }} />
                <div className="block-title" style={{ color: 'var(--text-3)' }}>Adicionar seção</div>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                {['Projetos', 'Cursos', 'Voluntariado', 'Prêmios', 'Publicações'].map((s) => (
                  <button key={s} className="ghostbtn" style={{ padding: '4px 9px', fontSize: 11.5 }}>+ {s}</button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right dock: live preview + template picker */}
        <div style={{ width: 320, borderLeft: '1px solid var(--border)', background: '#fff', display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          {/* Preview thumb */}
          <div style={{ padding: '14px 16px 8px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 8 }}>
              <div style={{ fontSize: 12.5, fontWeight: 600 }}>Pré-visualização</div>
              <button className="btn btn-ghost btn-sm" style={{ padding: '3px 6px', fontSize: 11 }}><Icons.Maximize size={11} /> Tela cheia</button>
            </div>
            <div style={{ background: 'var(--surface-2)', borderRadius: 8, padding: 12, display: 'flex', justifyContent: 'center' }}>
              <div style={{ width: 232, height: 328, overflow: 'hidden', borderRadius: 2, boxShadow: '0 4px 14px -4px rgba(15,15,18,0.12)' }}>
                <A4Sheet width={232} template="clean" accent="oklch(0.55 0.18 252)" />
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 4, marginTop: 8, fontSize: 11, color: 'var(--text-3)' }}>
              <button className="btn btn-ghost btn-sm" style={{ padding: '2px 5px' }}><Icons.ArrowDown size={10} style={{ transform: 'rotate(90deg)' }} /></button>
              <span className="mono">1 / 2</span>
              <button className="btn btn-ghost btn-sm" style={{ padding: '2px 5px' }}><Icons.ArrowDown size={10} style={{ transform: 'rotate(-90deg)' }} /></button>
            </div>
          </div>

          {/* Template picker */}
          <div style={{ flex: 1, padding: '12px 16px', overflow: 'auto' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 8 }}>
              <div style={{ fontSize: 12.5, fontWeight: 600 }}>Modelos</div>
              <span style={{ fontSize: 11, color: 'var(--text-3)' }}>6 disponíveis</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {[
                { name: 'Clássico',  meta: 'Atual',          active: true,  tag: '#3265e4' },
                { name: 'Editorial', meta: 'Serifado',       active: false, tag: '#1a1a20' },
                { name: 'Compacto',  meta: 'Tudo em 1 pág.', active: false, tag: '#22a05a' },
                { name: 'Tech',      meta: 'Mono + dark',    active: false, tag: '#0f1117' },
                { name: 'Bold',      meta: 'Coluna lateral', active: false, tag: '#c95a25' },
                { name: 'Minimal',   meta: 'Sem cor',        active: false, tag: '#475569' },
              ].map((t) => (
                <div key={t.name} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 9px', borderRadius: 7, border: '1px solid ' + (t.active ? 'var(--accent-border)' : 'var(--border)'), background: t.active ? 'var(--accent-soft)' : '#fff' }}>
                  <div style={{ width: 32, height: 42, background: '#fff', borderRadius: 3, border: '1px solid var(--border)', padding: 4, display: 'flex', flexDirection: 'column', gap: 2, flexShrink: 0 }}>
                    <div style={{ height: 3, background: t.tag, borderRadius: 1 }} />
                    <div style={{ height: 1.5, background: 'var(--surface-3)', borderRadius: 1, width: '70%' }} />
                    <div style={{ height: 1, background: 'var(--surface-3)', borderRadius: 1 }} />
                    <div style={{ height: 1, background: 'var(--surface-3)', borderRadius: 1 }} />
                    <div style={{ height: 1, background: 'var(--surface-3)', borderRadius: 1 }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: t.active ? 'var(--accent)' : 'var(--text)' }}>{t.name}</div>
                    <div style={{ fontSize: 10.5, color: 'var(--text-3)' }}>{t.meta}</div>
                  </div>
                  {t.active && <Icons.Check size={13} style={{ color: 'var(--accent)' }} />}
                </div>
              ))}
            </div>
          </div>

          {/* Footer with quick controls */}
          <div style={{ borderTop: '1px solid var(--border)', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="label" style={{ fontSize: 10 }}>Cor</span>
            <div style={{ display: 'flex', gap: 4 }}>
              {['#3265e4', '#1a1a20', '#22a05a', '#c95a25'].map((c, i) => (
                <span key={c} style={{ width: 16, height: 16, borderRadius: 4, background: c, boxShadow: i === 0 ? '0 0 0 2px var(--accent-soft), inset 0 0 0 1.5px #fff' : 'inset 0 0 0 1px rgba(0,0,0,0.08)' }} />
              ))}
            </div>
            <div style={{ flex: 1 }} />
            <button className="btn btn-ghost btn-sm" style={{ padding: '4px 6px' }}><Icons.Settings size={12} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ResumeV1, ResumeV2, ResumeV3 });
