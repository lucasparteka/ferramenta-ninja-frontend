/* eslint-disable */
// 3 variations of a printable menu builder (generic configurable).
// V1: structured editor + A4 preview
// V2: WYSIWYG inline editing on A4 + style panel
// V3: bento library of pre-made section blocks + drop zones

// ─── shared menu model ──────────────────────────────────────────────────────
const MENU = {
  name: 'Bar do Manoel',
  tagline: 'Cozinha de raiz · desde 1987',
  contact: '+55 11 4002-8922 · Rua Aspicuelta, 218 · Vila Madalena',
  sections: [
    {
      title: 'Para começar',
      items: [
        { name: 'Pastéis da casa (4 un)', desc: 'recheios variados, massa fina', price: 'R$ 32' },
        { name: 'Bolinho de feijoada',     desc: 'com geleia de pimenta caseira',   price: 'R$ 38' },
        { name: 'Linguiça artesanal',      desc: 'com farofa crocante e couve',     price: 'R$ 36' },
      ],
    },
    {
      title: 'Pratos principais',
      items: [
        { name: 'Feijoada completa', desc: 'arroz, couve, farofa, laranja, torresmo', price: 'R$ 78' },
        { name: 'Bife à parmegiana', desc: 'molho ao sugo, mozzarella, batatas',       price: 'R$ 72' },
        { name: 'Picanha na chapa',  desc: 'arroz à grega, vinagrete, mandioca',       price: 'R$ 96' },
        { name: 'Moqueca de peixe',  desc: 'leite de coco, dendê, arroz branco',       price: 'R$ 88' },
      ],
    },
    {
      title: 'Sobremesas',
      items: [
        { name: 'Pavê de doce de leite', desc: 'biscoito champagne, raspas de chocolate', price: 'R$ 26' },
        { name: 'Pudim de leite',         desc: 'calda de caramelo escura',                price: 'R$ 22' },
        { name: 'Quindim',                desc: 'gema, açúcar, coco — receita da Dona Yara', price: 'R$ 18' },
      ],
    },
    {
      title: 'Bebidas',
      items: [
        { name: 'Caipirinha tradicional', desc: 'limão, açúcar, cachaça artesanal', price: 'R$ 28' },
        { name: 'Chopp escuro 300ml',      desc: 'malte tostado, cremoso',           price: 'R$ 14' },
        { name: 'Suco de cupuaçu',          desc: 'natural, sem açúcar',              price: 'R$ 16' },
      ],
    },
  ],
};

// Renders a printable A4 menu (clean / classic style)
function MenuA4({ scale = 0.5, theme = 'classico' }) {
  // A4 = 794 × 1123 px at 96dpi
  const W = 794 * scale;
  const H = 1123 * scale;

  const isChalk = theme === 'chalkboard';
  const isModern = theme === 'moderno';

  const bg = isChalk ? '#1d2620' : '#fff';
  const fg = isChalk ? '#f8f4ea' : '#1a1a20';
  const muted = isChalk ? '#9ba89a' : '#4a4a52';
  const accent = isModern ? '#c95a25' : isChalk ? '#f3c34a' : '#1a1a20';
  const sectionHeading = isChalk ? 'serif' : isModern ? 'sans-serif' : 'serif';

  return (
    <div style={{
      width: W, height: H, background: bg, color: fg,
      boxShadow: '0 4px 14px rgba(0,0,0,0.10), 0 1px 3px rgba(0,0,0,0.06)',
      borderRadius: 2,
      fontFamily: isChalk ? '"Caveat", "Brush Script MT", cursive' : '"Georgia", serif',
      padding: 56 * scale,
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{ textAlign: 'center', borderBottom: `2px solid ${accent}`, paddingBottom: 16 * scale, marginBottom: 22 * scale }}>
        <div style={{
          fontSize: 38 * scale, fontWeight: 700, letterSpacing: isChalk ? '0' : '0.02em',
          fontFamily: sectionHeading === 'serif' ? '"Playfair Display", "Georgia", serif' : '"Inter", sans-serif',
          lineHeight: 1.05,
          color: fg,
        }}>{MENU.name}</div>
        <div style={{ fontSize: 11.5 * scale, color: muted, marginTop: 6 * scale, fontStyle: 'italic' }}>{MENU.tagline}</div>
        <div style={{ fontSize: 9 * scale, color: muted, marginTop: 8 * scale, letterSpacing: '0.05em' }}>{MENU.contact}</div>
      </div>

      {/* Sections in 2 columns */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 * scale }}>
        {MENU.sections.map((s, si) => (
          <div key={s.title} style={{ breakInside: 'avoid' }}>
            <div style={{
              fontSize: 14 * scale, fontWeight: 700,
              letterSpacing: isModern ? '0.18em' : '0.08em',
              textTransform: 'uppercase',
              color: accent,
              borderBottom: `1px solid ${accent}55`,
              paddingBottom: 4 * scale,
              marginBottom: 10 * scale,
              fontFamily: isChalk ? '"Caveat", cursive' : '"Inter", sans-serif',
            }}>{s.title}</div>
            {s.items.map((it, ii) => (
              <div key={ii} style={{ marginBottom: 10 * scale }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 * scale }}>
                  <span style={{ fontSize: 11.5 * scale, fontWeight: 600, lineHeight: 1.2, color: fg, fontFamily: '"Georgia", serif' }}>{it.name}</span>
                  <span style={{ flex: 1, borderBottom: `1px dotted ${muted}88`, transform: `translateY(-${2 * scale}px)` }} />
                  <span style={{ fontSize: 11 * scale, fontWeight: 700, color: fg, fontFamily: '"Inter", sans-serif', fontVariantNumeric: 'tabular-nums' }}>{it.price}</span>
                </div>
                <div style={{ fontSize: 9.5 * scale, color: muted, marginTop: 1 * scale, fontStyle: 'italic', lineHeight: 1.35 }}>{it.desc}</div>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div style={{ position: 'absolute', bottom: 30 * scale, left: 56 * scale, right: 56 * scale, borderTop: `1px solid ${muted}33`, paddingTop: 10 * scale, display: 'flex', justifyContent: 'space-between', fontSize: 8.5 * scale, color: muted, letterSpacing: '0.04em' }}>
        <span>Couvert artístico R$ 6 · serviço 10%</span>
        <span>www.bardomanoel.com.br</span>
      </div>
    </div>
  );
}

// ─── V1 · structured editor + A4 preview ────────────────────────────────────
function CardapioV1() {
  return (
    <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '340px 1fr', background: '#f3f3f4' }}>
      {/* Editor */}
      <div style={{ borderRight: '1px solid var(--border)', background: '#fff', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Icons.Coffee size={16} />
          <span style={{ fontSize: 14, fontWeight: 700 }}>Criador de cardápio</span>
          <div style={{ flex: 1 }} />
          <select style={{ padding: '4px 8px', border: '1px solid var(--border-strong)', borderRadius: 'var(--radius-sm)', background: '#fff', fontSize: 11.5 }}>
            <option>Clássico</option><option>Moderno</option><option>Chalkboard</option>
          </select>
        </div>

        <div style={{ flex: 1, overflow: 'auto', padding: '14px 16px' }}>
          {/* Header fields */}
          <div className="label" style={{ marginBottom: 8 }}>Cabeçalho</div>
          <input defaultValue={MENU.name} style={{ width: '100%', padding: '9px 10px', border: '1px solid var(--border-strong)', borderRadius: 'var(--radius-sm)', background: '#fff', fontSize: 13, fontWeight: 600, marginBottom: 6 }} />
          <input defaultValue={MENU.tagline} style={{ width: '100%', padding: '8px 10px', border: '1px solid var(--border-strong)', borderRadius: 'var(--radius-sm)', background: '#fff', fontSize: 12, marginBottom: 6 }} />
          <input defaultValue={MENU.contact} style={{ width: '100%', padding: '8px 10px', border: '1px solid var(--border-strong)', borderRadius: 'var(--radius-sm)', background: '#fff', fontSize: 12, marginBottom: 18 }} />

          {/* Sections (collapsible) */}
          <div className="label" style={{ marginBottom: 8, display: 'flex', alignItems: 'center' }}>
            <span>Seções</span>
            <span style={{ marginLeft: 'auto', color: 'var(--text-3)', fontSize: 10 }}>{MENU.sections.length} ativas</span>
          </div>

          {MENU.sections.map((s, si) => (
            <div key={si} style={{
              border: '1px solid var(--border)', borderRadius: 'var(--radius)', marginBottom: 8,
              background: si === 1 ? 'var(--surface)' : '#fff',
            }}>
              {/* Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 10px', borderBottom: si === 1 ? '1px solid var(--border)' : 'none' }}>
                <Icons.Hash size={11} />
                <input defaultValue={s.title} style={{ flex: 1, border: 'none', background: 'transparent', fontWeight: 600, fontSize: 12.5 }} />
                <span className="chip" style={{ fontSize: 10, padding: '0 5px' }}>{s.items.length} itens</span>
                <button className="btn btn-ghost btn-sm" style={{ padding: '3px 4px' }}><Icons.Chevron size={11} style={{ transform: si === 1 ? 'rotate(90deg)' : '' }} /></button>
              </div>

              {/* Items list — only visible for active section */}
              {si === 1 && (
                <div style={{ padding: '8px 10px' }}>
                  {s.items.map((it, ii) => (
                    <div key={ii} style={{ display: 'grid', gridTemplateColumns: '1fr 70px 24px', gap: 6, marginBottom: 6, alignItems: 'center' }}>
                      <input defaultValue={it.name} style={{ padding: '6px 8px', border: '1px solid var(--border)', borderRadius: 4, background: '#fff', fontSize: 11.5 }} />
                      <input defaultValue={it.price} style={{ padding: '6px 8px', border: '1px solid var(--border)', borderRadius: 4, background: '#fff', fontSize: 11.5, fontFamily: 'var(--mono)', textAlign: 'right' }} />
                      <button className="btn btn-ghost btn-sm" style={{ padding: '5px 4px', color: 'var(--text-3)' }}><Icons.X size={11} /></button>
                    </div>
                  ))}
                  <button style={{
                    width: '100%', padding: '6px 8px', borderRadius: 4,
                    border: '1px dashed var(--border-strong)', color: 'var(--text-3)', fontSize: 11.5,
                    background: 'transparent',
                  }}>+ Item</button>
                </div>
              )}
            </div>
          ))}

          <button style={{
            display: 'block', width: '100%', padding: '10px 12px', borderRadius: 'var(--radius)',
            border: '1px dashed var(--border-strong)', color: 'var(--text-3)', fontSize: 12,
            background: 'transparent',
          }}><Icons.Plus size={11} /> Adicionar seção</button>
        </div>

        <div style={{ padding: 12, borderTop: '1px solid var(--border)', display: 'flex', gap: 6 }}>
          <button className="btn" style={{ flex: 1, justifyContent: 'center' }}><Icons.Download size={12} /> PDF</button>
          <button className="btn btn-primary" style={{ flex: 2, justifyContent: 'center', fontWeight: 600 }}>
            <Icons.Briefcase size={12} /> Imprimir
          </button>
        </div>
      </div>

      {/* A4 preview */}
      <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <div style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 13, fontWeight: 600 }}>Pré-visualização A4</span>
          <span className="chip">retrato · 794 × 1123 px</span>
          <div style={{ flex: 1 }} />
          <button className="btn btn-sm">−</button>
          <span className="mono" style={{ fontSize: 12, minWidth: 40, textAlign: 'center' }}>54%</span>
          <button className="btn btn-sm">+</button>
        </div>
        <div style={{ flex: 1, overflow: 'auto', display: 'flex', justifyContent: 'center', padding: 24, background: 'linear-gradient(180deg, #f3f3f4, #ececee)' }}>
          <div style={{ transformOrigin: 'top center' }}>
            <MenuA4 scale={0.54} theme="classico" />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── V2 · WYSIWYG inline + style panel ──────────────────────────────────────
function CardapioV2() {
  return (
    <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 300px', background: '#ececee' }}>
      {/* Stage */}
      <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <div style={{ padding: '12px 24px', borderBottom: '1px solid var(--border)', background: '#fff', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Icons.Coffee size={16} />
          <span style={{ fontSize: 14, fontWeight: 700 }}>Cardápio</span>
          <span className="chip">Clique nos elementos para editar</span>
          <div style={{ flex: 1 }} />
          <button className="btn btn-sm"><Icons.Refresh size={11} /> Desfazer</button>
          <button className="btn btn-primary btn-sm"><Icons.Briefcase size={11} /> Imprimir</button>
        </div>

        <div style={{ flex: 1, overflow: 'auto', display: 'flex', justifyContent: 'center', alignItems: 'flex-start', padding: 30, position: 'relative' }}>
          {/* Edit ring */}
          <div style={{ position: 'relative' }}>
            <MenuA4 scale={0.58} theme="moderno" />
            {/* Selection ring around section header */}
            <div style={{
              position: 'absolute',
              top: 200, left: 50,
              width: 200, height: 24,
              border: '1.5px solid var(--accent)',
              borderRadius: 2,
              outline: '4px solid var(--accent-soft)',
              pointerEvents: 'none',
            }}>
              {/* Action tip */}
              <div style={{
                position: 'absolute', top: -32, left: -2,
                background: '#1a1a20', color: '#fff', padding: '4px 8px',
                borderRadius: 6, fontSize: 11, display: 'flex', alignItems: 'center', gap: 6,
                whiteSpace: 'nowrap',
              }}>
                <strong>B</strong>
                <em style={{ marginLeft: 4 }}>I</em>
                <span style={{ width: 1, height: 12, background: 'rgba(255,255,255,0.2)', margin: '0 4px' }} />
                <span style={{ opacity: 0.7 }}>Pratos principais</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer status */}
        <div style={{ padding: '10px 24px', borderTop: '1px solid var(--border)', background: '#fff', display: 'flex', alignItems: 'center', gap: 12, fontSize: 11.5, color: 'var(--text-3)' }}>
          <span><Icons.Check size={11} /> Salvo automaticamente</span>
          <span>·</span>
          <span><Icons.Hash size={11} /> 4 seções · 13 itens</span>
          <div style={{ flex: 1 }} />
          <span>Editado há 14s</span>
        </div>
      </div>

      {/* Style panel */}
      <div style={{ borderLeft: '1px solid var(--border)', background: '#fff', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)' }}>
          <span style={{ fontSize: 13, fontWeight: 700 }}>Refinar</span>
        </div>

        <div style={{ flex: 1, overflow: 'auto', padding: '14px 16px' }}>
          <div className="label" style={{ marginBottom: 8 }}>Modelo</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, marginBottom: 18 }}>
            {[
              { name: 'Clássico', bg: '#fff' },
              { name: 'Moderno', bg: '#faf5ee', active: true },
              { name: 'Chalk', bg: '#1d2620', dark: true },
              { name: 'Editorial', bg: '#fff' },
              { name: 'Minimal', bg: '#fff' },
              { name: 'Bistro', bg: '#fef7ea' },
            ].map(m => (
              <button key={m.name} style={{
                padding: 6,
                borderRadius: 'var(--radius-sm)',
                border: m.active ? '1.5px solid var(--accent)' : '1px solid var(--border)',
                background: m.active ? 'var(--accent-soft)' : '#fff',
              }}>
                <div style={{ height: 32, borderRadius: 2, background: m.bg, border: '1px solid var(--border)', marginBottom: 4, position: 'relative', overflow: 'hidden' }}>
                  <div style={{ position: 'absolute', top: 4, left: 4, right: 4, height: 2, background: m.dark ? '#f8f4ea' : '#1a1a20' }} />
                  <div style={{ position: 'absolute', top: 10, left: 4, right: 4, height: 1, background: m.dark ? '#888' : '#aaa' }} />
                  <div style={{ position: 'absolute', top: 14, left: 4, right: 4, height: 1, background: m.dark ? '#888' : '#aaa' }} />
                </div>
                <div style={{ fontSize: 10.5, fontWeight: 600, textAlign: 'center', color: m.active ? 'var(--accent)' : 'var(--text-2)' }}>{m.name}</div>
              </button>
            ))}
          </div>

          <div className="label" style={{ marginBottom: 8 }}>Cor de destaque</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 5, marginBottom: 18 }}>
            {['#c95a25', '#1a1a20', '#22a05a', '#820AD1', '#0033a0', '#e63946'].map((c, i) => (
              <span key={c} style={{
                aspectRatio: '1', borderRadius: 4, background: c,
                boxShadow: i === 0 ? `0 0 0 2px ${c}55, inset 0 0 0 2px #fff` : 'inset 0 0 0 1px rgba(0,0,0,0.08)',
              }} />
            ))}
          </div>

          <div className="label" style={{ marginBottom: 8 }}>Tipografia</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginBottom: 18 }}>
            {[
              { display: 'Playfair', body: 'Inter', active: true },
              { display: 'Georgia', body: 'Inter' },
              { display: 'Caveat (manuscrita)', body: 'Inter' },
              { display: 'Inter', body: 'Inter' },
            ].map((f, i) => (
              <button key={i} className={'toggle' + (f.active ? ' on' : '')} style={{ justifyContent: 'flex-start', fontSize: 11.5 }}>
                <span style={{ fontFamily: 'serif', fontStyle: 'italic' }}>{f.display}</span>
                <span style={{ color: 'var(--text-3)', margin: '0 4px' }}>+</span>
                <span style={{ fontFamily: 'var(--font)' }}>{f.body}</span>
              </button>
            ))}
          </div>

          <div className="label" style={{ marginBottom: 8 }}>Colunas</div>
          <div style={{ display: 'flex', gap: 5, marginBottom: 16 }}>
            {[
              { l: '1 coluna' },
              { l: '2 colunas', active: true },
              { l: '3 colunas' },
            ].map(c => (
              <button key={c.l} className={'toggle' + (c.active ? ' on' : '')} style={{ flex: 1, justifyContent: 'center', fontSize: 11 }}>{c.l}</button>
            ))}
          </div>

          <div className="label" style={{ marginBottom: 8 }}>Papel</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 5, marginBottom: 16 }}>
            {[
              { l: 'A4', active: true }, { l: 'A5' }, { l: 'Carta' }, { l: 'Quadro' },
            ].map(p => (
              <button key={p.l} className={'toggle' + (p.active ? ' on' : '')} style={{ justifyContent: 'center', fontSize: 11, padding: '5px 0' }}>{p.l}</button>
            ))}
          </div>

          <div className="label" style={{ marginBottom: 8 }}>Mostrar</div>
          {['Tagline', 'Contato', 'Linhas pontilhadas', 'Rodapé legal'].map((s, i) => (
            <label key={s} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, padding: '3px 0' }}>
              <input type="checkbox" defaultChecked={i !== 3} style={{ accentColor: 'var(--accent)' }} /> {s}
            </label>
          ))}
        </div>

        <div style={{ padding: 12, borderTop: '1px solid var(--border)', display: 'flex', gap: 6 }}>
          <button className="btn btn-sm" style={{ flex: 1 }}><Icons.Download size={11} /> PDF</button>
          <button className="btn btn-primary btn-sm" style={{ flex: 1, justifyContent: 'center' }}><Icons.Briefcase size={11} /> Imprimir</button>
        </div>
      </div>
    </div>
  );
}

// ─── V3 · Bento library of blocks + drop zones ──────────────────────────────
function CardapioV3() {
  const blocks = [
    { cat: 'Cabeçalhos', items: [
      { name: 'Título + tagline', kind: 'title' },
      { name: 'Brasão + endereço',  kind: 'crest' },
      { name: 'Banner com foto',    kind: 'banner' },
    ]},
    { cat: 'Comida', items: [
      { name: 'Entradas',           kind: 'starters' },
      { name: 'Pratos principais',  kind: 'mains', dragging: true },
      { name: 'Massas e risotos',   kind: 'pasta' },
      { name: 'Saladas',            kind: 'salads' },
      { name: 'Sobremesas',         kind: 'desserts' },
    ]},
    { cat: 'Bebidas', items: [
      { name: 'Drinks autorais',    kind: 'cocktails' },
      { name: 'Cervejas',           kind: 'beer' },
      { name: 'Vinhos por taça',    kind: 'wine' },
      { name: 'Sucos e refris',     kind: 'soft' },
    ]},
    { cat: 'Extras', items: [
      { name: 'Promoção do dia',    kind: 'promo' },
      { name: 'Combos',             kind: 'combo' },
      { name: 'QR + redes',         kind: 'qr' },
    ]},
  ];

  return (
    <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '230px 1fr 280px', background: '#ececee' }}>
      {/* Library */}
      <div style={{ borderRight: '1px solid var(--border)', background: '#fff', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Icons.Tree size={14} />
          <span style={{ fontSize: 13, fontWeight: 700 }}>Biblioteca</span>
          <div style={{ flex: 1 }} />
          <span style={{ fontSize: 10, color: 'var(--text-3)' }}>arraste</span>
        </div>

        {/* Search */}
        <div style={{ padding: '10px 12px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 10px', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', background: 'var(--surface)' }}>
            <Icons.Search size={12} />
            <input placeholder="Buscar bloco…" style={{ flex: 1, border: 'none', background: 'transparent', fontSize: 12 }} />
          </div>
        </div>

        <div style={{ flex: 1, overflow: 'auto', padding: '10px 12px' }}>
          {blocks.map(g => (
            <div key={g.cat} style={{ marginBottom: 14 }}>
              <div className="label" style={{ marginBottom: 6, fontSize: 10 }}>{g.cat}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {g.items.map(b => (
                  <div key={b.name} style={{
                    display: 'flex', alignItems: 'center', gap: 6,
                    padding: '6px 8px', borderRadius: 'var(--radius-sm)',
                    border: b.dragging ? '1.5px solid var(--accent)' : '1px solid var(--border)',
                    background: b.dragging ? 'var(--accent-soft)' : '#fff',
                    cursor: 'grab',
                    transform: b.dragging ? 'rotate(-1.5deg)' : '',
                    boxShadow: b.dragging ? '0 6px 12px rgba(0,0,0,0.10)' : 'none',
                  }}>
                    <span style={{
                      display: 'inline-flex', flexDirection: 'column', gap: 2,
                      color: b.dragging ? 'var(--accent)' : 'var(--text-3)',
                    }}>
                      <span style={{ width: 8, height: 1, background: 'currentColor' }} />
                      <span style={{ width: 8, height: 1, background: 'currentColor' }} />
                      <span style={{ width: 8, height: 1, background: 'currentColor' }} />
                    </span>
                    <span style={{ fontSize: 11.5, fontWeight: 500, color: b.dragging ? 'var(--accent)' : 'var(--text)' }}>{b.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Drop zone */}
      <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <div style={{ padding: '12px 24px', borderBottom: '1px solid var(--border)', background: '#fff', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 13, fontWeight: 700 }}>Tela do cardápio</span>
          <span className="chip">A4 · retrato</span>
          <div style={{ flex: 1 }} />
          <button className="btn btn-sm">−</button>
          <span className="mono" style={{ fontSize: 12, minWidth: 40, textAlign: 'center' }}>62%</span>
          <button className="btn btn-sm">+</button>
        </div>

        <div style={{ flex: 1, overflow: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 24, position: 'relative' }}>
          {/* Canvas with blocks dropped */}
          <div style={{
            width: 794 * 0.62, minHeight: 1123 * 0.62, background: '#fff',
            boxShadow: '0 4px 14px rgba(0,0,0,0.10), 0 1px 3px rgba(0,0,0,0.06)',
            padding: 36, display: 'flex', flexDirection: 'column', gap: 14,
            fontFamily: '"Georgia", serif', position: 'relative',
          }}>
            {/* Block: title */}
            <div style={{ padding: '12px 14px', border: '1px dashed transparent', borderRadius: 6, position: 'relative' }}>
              <div style={{ position: 'absolute', top: 2, left: 4, fontSize: 9, color: 'var(--accent)', fontFamily: 'var(--font)', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Título</div>
              <div style={{ textAlign: 'center', borderBottom: '2px solid #1a1a20', paddingBottom: 12, marginTop: 4 }}>
                <div style={{ fontSize: 26, fontWeight: 700, fontFamily: '"Playfair Display", serif' }}>{MENU.name}</div>
                <div style={{ fontSize: 10, color: '#4a4a52', marginTop: 4, fontStyle: 'italic' }}>{MENU.tagline}</div>
              </div>
            </div>

            {/* Block: starters */}
            <div style={{ padding: '10px 14px', border: '1px solid var(--border)', borderRadius: 6, background: '#fafafa', fontFamily: '"Georgia", serif' }}>
              <div style={{ position: 'absolute', marginTop: -4, fontSize: 9, color: 'var(--text-3)', fontFamily: 'var(--font)', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Entradas</div>
              <div style={{ marginTop: 6 }}>
                <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', borderBottom: '1px solid #1a1a2055', paddingBottom: 3, marginBottom: 8, fontFamily: 'var(--font)' }}>Para começar</div>
                {MENU.sections[0].items.map((it, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 4 }}>
                    <span style={{ fontSize: 10, fontWeight: 600 }}>{it.name}</span>
                    <span style={{ flex: 1, borderBottom: '1px dotted #aaa' }} />
                    <span style={{ fontSize: 10, fontWeight: 700, fontFamily: 'var(--font)' }}>{it.price}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Block: hovered drop zone (where the dragged "Pratos principais" will land) */}
            <div style={{
              padding: 16,
              border: '2px dashed var(--accent)',
              borderRadius: 6,
              background: 'var(--accent-soft)',
              color: 'var(--accent)',
              fontFamily: 'var(--font)',
              textAlign: 'center',
              fontSize: 12.5, fontWeight: 600,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            }}>
              <Icons.ArrowDown size={14} />
              Soltar bloco "Pratos principais" aqui
            </div>

            {/* Block: desserts (small) */}
            <div style={{ padding: '10px 14px', border: '1px solid var(--border)', borderRadius: 6, opacity: 0.6, fontFamily: '"Georgia", serif' }}>
              <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', borderBottom: '1px solid #1a1a2055', paddingBottom: 3, marginBottom: 8, fontFamily: 'var(--font)' }}>Sobremesas</div>
              {MENU.sections[2].items.slice(0, 2).map((it, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 4 }}>
                  <span style={{ fontSize: 10, fontWeight: 600 }}>{it.name}</span>
                  <span style={{ flex: 1, borderBottom: '1px dotted #aaa' }} />
                  <span style={{ fontSize: 10, fontWeight: 700, fontFamily: 'var(--font)' }}>{it.price}</span>
                </div>
              ))}
            </div>

            <div style={{ fontFamily: 'var(--font)', fontSize: 10, textAlign: 'center', color: 'var(--text-3)', borderTop: '1px solid var(--border)', paddingTop: 8, marginTop: 'auto' }}>
              {MENU.contact}
            </div>
          </div>
        </div>
      </div>

      {/* Export / paper */}
      <div style={{ borderLeft: '1px solid var(--border)', background: '#fff', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)' }}>
          <span style={{ fontSize: 13, fontWeight: 700 }}>Papel e exportação</span>
        </div>

        <div style={{ flex: 1, overflow: 'auto', padding: '14px 16px' }}>
          <div className="label" style={{ marginBottom: 8 }}>Tamanho</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 5, marginBottom: 14 }}>
            {[{ l: 'A4', sub: '210×297', active: true }, { l: 'A5', sub: '148×210' }, { l: 'Carta', sub: '216×279' }].map(p => (
              <button key={p.l} className={'toggle' + (p.active ? ' on' : '')} style={{ flexDirection: 'column', alignItems: 'center', padding: '7px 0' }}>
                <span style={{ fontWeight: 600, fontSize: 12 }}>{p.l}</span>
                <span style={{ fontSize: 9.5, color: 'var(--text-3)', fontFamily: 'var(--mono)' }}>{p.sub}</span>
              </button>
            ))}
          </div>

          <div className="label" style={{ marginBottom: 8 }}>Orientação</div>
          <div style={{ display: 'flex', gap: 5, marginBottom: 14 }}>
            {['Retrato', 'Paisagem'].map((o, i) => (
              <button key={o} className={'toggle' + (i === 0 ? ' on' : '')} style={{ flex: 1, justifyContent: 'center', fontSize: 11 }}>{o}</button>
            ))}
          </div>

          <div className="label" style={{ marginBottom: 8 }}>Margens</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <input type="range" min="10" max="36" defaultValue="20" style={{ flex: 1, accentColor: 'var(--accent)' }} />
            <span className="mono" style={{ fontSize: 11, minWidth: 36, textAlign: 'right' }}>20mm</span>
          </div>

          <div className="label" style={{ marginBottom: 8 }}>Sangrado</div>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, padding: '3px 0' }}>
            <input type="checkbox" style={{ accentColor: 'var(--accent)' }} /> Adicionar 3mm para impressão profissional
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, padding: '3px 0' }}>
            <input type="checkbox" defaultChecked style={{ accentColor: 'var(--accent)' }} /> Marcas de corte
          </label>

          <div className="label" style={{ marginBottom: 8, marginTop: 14 }}>Exportar</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <button className="btn" style={{ justifyContent: 'flex-start', padding: '8px 10px' }}>
              <Icons.Download size={12} />
              <div style={{ marginLeft: 6 }}>
                <div style={{ fontSize: 12, fontWeight: 600 }}>PDF para impressão</div>
                <div style={{ fontSize: 10, color: 'var(--text-3)' }}>CMYK · 300dpi</div>
              </div>
            </button>
            <button className="btn" style={{ justifyContent: 'flex-start', padding: '8px 10px' }}>
              <Icons.Download size={12} />
              <div style={{ marginLeft: 6 }}>
                <div style={{ fontSize: 12, fontWeight: 600 }}>PDF para tela</div>
                <div style={{ fontSize: 10, color: 'var(--text-3)' }}>RGB · QR clicável</div>
              </div>
            </button>
            <button className="btn" style={{ justifyContent: 'flex-start', padding: '8px 10px' }}>
              <Icons.Download size={12} />
              <div style={{ marginLeft: 6 }}>
                <div style={{ fontSize: 12, fontWeight: 600 }}>PNG / JPG</div>
                <div style={{ fontSize: 10, color: 'var(--text-3)' }}>para redes sociais</div>
              </div>
            </button>
          </div>
        </div>

        <div style={{ padding: 12, borderTop: '1px solid var(--border)' }}>
          <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '10px 0', fontWeight: 600 }}>
            <Icons.Briefcase size={13} /> Imprimir
          </button>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { CardapioV1, CardapioV2, CardapioV3 });
