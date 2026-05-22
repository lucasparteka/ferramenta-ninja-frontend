/* eslint-disable */
// 4 variations of a JWT decoder.

const JWT_HEAD = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6IjJhYzEzZiJ9';
const JWT_PAYL = 'eyJzdWIiOiI4MzdmZS0yMmEiLCJuYW1lIjoiTHVjYXMgUC4iLCJlbWFpbCI6Imx1Y2FzQGV4ZW1wbG8uYnIiLCJyb2xlcyI6WyJhZG1pbiIsImVkaXRvciJdLCJpYXQiOjE3Mzc1NDM2MDAsImV4cCI6MTczNzU0NzIwMCwiaXNzIjoiaHR0cHM6Ly9leGVtcGxvLmJyIiwiYXVkIjoiYXBpLnY0In0';
const JWT_SIG  = 'Lkv8wK2-mZqB3Ph7nT5fJxYr_eU9aHcRgIdN0sM4VbA';
const JWT_FULL = `${JWT_HEAD}.${JWT_PAYL}.${JWT_SIG}`;

const HEADER_OBJ = `{
  "alg": "HS256",
  "typ": "JWT",
  "kid": "2ac13f"
}`;

const PAYLOAD_OBJ = `{
  "sub": "837fe-22a",
  "name": "Lucas P.",
  "email": "lucas@exemplo.br",
  "roles": ["admin", "editor"],
  "iat": 1737543600,
  "exp": 1737547200,
  "iss": "https://exemplo.br",
  "aud": "api.v4"
}`;

const CLAIMS = [
  { k: 'sub',   label: 'Subject',     val: '837fe-22a',                          std: true, desc: 'Identifica o usuário' },
  { k: 'name',  label: 'Nome',        val: 'Lucas P.',                           std: false, desc: 'Claim customizada' },
  { k: 'email', label: 'E-mail',      val: 'lucas@exemplo.br',                   std: false, desc: 'Claim customizada' },
  { k: 'roles', label: 'Roles',       val: ['admin', 'editor'],                  std: false, desc: 'Permissões do usuário', isArr: true },
  { k: 'iat',   label: 'Issued at',   val: '1737543600',                         std: true, desc: '22 jan 2025, 11:00 UTC · há 3 min' },
  { k: 'exp',   label: 'Expires',     val: '1737547200',                         std: true, desc: '22 jan 2025, 12:00 UTC · em 57 min', accent: 'add' },
  { k: 'iss',   label: 'Issuer',      val: 'https://exemplo.br',                 std: true, desc: 'Quem emitiu o token' },
  { k: 'aud',   label: 'Audience',    val: 'api.v4',                             std: true, desc: 'Para qual API' },
];

function JwtStyles() {
  return (
    <style>{`
      .jwt { font-family: var(--font); color: var(--text); background: var(--bg); }
      .jwt .pane { background:#fff; border:1px solid var(--border); border-radius:var(--radius); }
      .jwt .tok { font-family:var(--mono); font-size:13.5px; line-height:1.55; word-break:break-all; letter-spacing:0; }
      .jwt .tok .seg-h { color: oklch(0.55 0.18 25); }     /* red-ish header */
      .jwt .tok .seg-p { color: oklch(0.50 0.18 290); }    /* violet payload */
      .jwt .tok .seg-s { color: oklch(0.55 0.16 200); }    /* teal signature */
      .jwt .tok .dot   { color: var(--text-3); font-weight:600; }
      .jwt .json { font-family:var(--mono); font-size:13px; line-height:1.55; white-space:pre; }
      .jwt .json .k { color: oklch(0.45 0.05 250); }
      .jwt .json .s { color: oklch(0.45 0.18 145); }
      .jwt .json .n { color: oklch(0.55 0.18 25); }
      .jwt .json .p { color: var(--text-3); }
      .jwt .pill {
        display:inline-flex; align-items:center; gap:5px;
        padding:3px 8px; border-radius:999px; font-size:11px; font-weight:600;
      }
      .jwt .pill-ok { background:var(--add-soft); color:var(--add); }
      .jwt .pill-warn { background:var(--warn-soft); color:var(--warn); }
      .jwt .pill-err { background:var(--del-soft); color:var(--del); }
    `}</style>
  );
}

function ColoredToken({ size = 13.5 }) {
  return (
    <div className="tok" style={{ fontSize: size }}>
      <span className="seg-h">{JWT_HEAD}</span>
      <span className="dot">.</span>
      <span className="seg-p">{JWT_PAYL}</span>
      <span className="dot">.</span>
      <span className="seg-s">{JWT_SIG}</span>
    </div>
  );
}

function HighlightedJson({ text }) {
  // Lightly stylize key/string/number for visual richness
  const lines = text.split('\n');
  return (
    <div className="json">
      {lines.map((line, i) => {
        const m = line.match(/^(\s*)("[\w]+"):\s*(.*)$/);
        if (!m) return <div key={i}>{line || ' '}</div>;
        const [, indent, key, rest] = m;
        const isNum = /^\d+,?$/.test(rest.trim());
        const isStr = /^".*",?$/.test(rest.trim());
        const isArr = /^\[/.test(rest.trim());
        return (
          <div key={i}>
            <span>{indent}</span>
            <span className="k">{key}</span>
            <span className="p">: </span>
            <span className={isStr ? 's' : isNum ? 'n' : ''}>{rest}</span>
          </div>
        );
      })}
    </div>
  );
}

// ============================================================
// V1 — Three column: token | header | payload (classic)
// ============================================================
function JwtV1() {
  return (
    <div className="jwt" style={{ padding:24, height:'100%', display:'flex', flexDirection:'column', gap:14 }}>
      <JwtStyles />
      <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between' }}>
        <div>
          <div style={{ fontSize:18, fontWeight:600, letterSpacing:'-0.01em' }}>Decodificador JWT</div>
          <div style={{ fontSize:12.5, color:'var(--text-3)', marginTop:2 }}>Cole um token · decodificação 100% no navegador · nada sai daqui.</div>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <span className="pill pill-ok"><Icons.Check size={11}/> Assinatura verificada</span>
          <button className="btn"><Icons.Copy size={13}/></button>
          <button className="btn"><Icons.Trash size={13}/></button>
        </div>
      </div>

      {/* Token input */}
      <div className="pane" style={{ padding:'14px 18px' }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:8 }}>
          <div className="label">Token codificado</div>
          <div style={{ display:'flex', gap:6 }}>
            <span style={{ display:'inline-flex', alignItems:'center', gap:4, fontSize:11 }}>
              <span style={{ width:8, height:8, borderRadius:2, background:'oklch(0.55 0.18 25)' }}/>
              <span style={{ color:'var(--text-3)' }}>cabeçalho</span>
            </span>
            <span style={{ display:'inline-flex', alignItems:'center', gap:4, fontSize:11 }}>
              <span style={{ width:8, height:8, borderRadius:2, background:'oklch(0.50 0.18 290)' }}/>
              <span style={{ color:'var(--text-3)' }}>payload</span>
            </span>
            <span style={{ display:'inline-flex', alignItems:'center', gap:4, fontSize:11 }}>
              <span style={{ width:8, height:8, borderRadius:2, background:'oklch(0.55 0.16 200)' }}/>
              <span style={{ color:'var(--text-3)' }}>assinatura</span>
            </span>
          </div>
        </div>
        <ColoredToken/>
      </div>

      {/* Decoded panes */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1.4fr 1fr', gap:12, flex:1, minHeight:0 }}>
        {/* Header */}
        <div className="pane" style={{ padding:'14px 18px', display:'flex', flexDirection:'column', gap:10 }}>
          <div style={{ display:'flex', alignItems:'center', gap:6 }}>
            <span style={{ width:8, height:8, borderRadius:2, background:'oklch(0.55 0.18 25)' }}/>
            <div style={{ fontWeight:600 }}>Cabeçalho</div>
          </div>
          <HighlightedJson text={HEADER_OBJ}/>
          <div className="divider divider-h" style={{ marginTop:4 }}/>
          <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
            <div style={{ display:'flex', justifyContent:'space-between' }}>
              <span style={{ fontSize:11.5, color:'var(--text-3)' }}>Algoritmo</span>
              <span className="mono" style={{ fontSize:11.5, fontWeight:600 }}>HS256</span>
            </div>
            <div style={{ display:'flex', justifyContent:'space-between' }}>
              <span style={{ fontSize:11.5, color:'var(--text-3)' }}>Key ID</span>
              <span className="mono" style={{ fontSize:11.5, fontWeight:600 }}>2ac13f</span>
            </div>
          </div>
        </div>

        {/* Payload */}
        <div className="pane" style={{ padding:'14px 18px', display:'flex', flexDirection:'column', gap:10 }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
            <div style={{ display:'flex', alignItems:'center', gap:6 }}>
              <span style={{ width:8, height:8, borderRadius:2, background:'oklch(0.50 0.18 290)' }}/>
              <div style={{ fontWeight:600 }}>Payload</div>
              <span className="chip" style={{ marginLeft:4 }}>8 claims</span>
            </div>
            <span className="pill pill-ok" style={{ background:'var(--add-soft)' }}><Icons.Check size={11}/> Não expirou</span>
          </div>
          <HighlightedJson text={PAYLOAD_OBJ}/>
        </div>

        {/* Signature */}
        <div className="pane" style={{ padding:'14px 18px', display:'flex', flexDirection:'column', gap:10 }}>
          <div style={{ display:'flex', alignItems:'center', gap:6 }}>
            <span style={{ width:8, height:8, borderRadius:2, background:'oklch(0.55 0.16 200)' }}/>
            <div style={{ fontWeight:600 }}>Assinatura</div>
          </div>
          <div className="mono" style={{ fontSize:12, color:'oklch(0.55 0.16 200)', wordBreak:'break-all', lineHeight:1.5, padding:'8px 10px', background:'var(--surface)', borderRadius:6 }}>
            {JWT_SIG}
          </div>
          <div className="divider divider-h"/>
          <div className="label">Verificar com segredo</div>
          <div style={{ padding:'8px 10px', border:'1px solid var(--border-strong)', borderRadius:6, background:'#fff', fontFamily:'var(--mono)', fontSize:12, color:'var(--text-3)' }}>
            your-256-bit-secret
          </div>
          <button className="btn btn-primary" style={{ justifyContent:'center' }}><Icons.Check size={12}/> Verificar assinatura</button>
          <div className="pill pill-ok" style={{ alignSelf:'flex-start' }}>
            <Icons.Check size={11}/> HMAC SHA-256 válido
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// V2 — Stacked: token at top, decoded sections vertical
// ============================================================
function JwtV2() {
  return (
    <div className="jwt" style={{ padding:24, height:'100%', display:'flex', flexDirection:'column', gap:12 }}>
      <JwtStyles />
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <div style={{ display:'flex', alignItems:'baseline', gap:12 }}>
          <div style={{ fontSize:18, fontWeight:600, letterSpacing:'-0.01em' }}>JWT</div>
          <span className="pill pill-ok"><Icons.Check size={11}/> Assinatura válida</span>
          <span className="pill" style={{ background:'var(--surface-2)', color:'var(--text-2)' }}><Icons.Clock size={10}/> Expira em 57 min</span>
        </div>
        <div style={{ display:'flex', padding:3, background:'var(--surface-2)', borderRadius:8 }}>
          <button style={{ padding:'5px 12px', fontSize:12, fontWeight:600, background:'#fff', borderRadius:6, boxShadow:'var(--shadow-sm)' }}>Visual</button>
          <button style={{ padding:'5px 12px', fontSize:12, color:'var(--text-2)' }}>JSON</button>
          <button style={{ padding:'5px 12px', fontSize:12, color:'var(--text-2)' }}>Raw</button>
        </div>
      </div>

      {/* Token band */}
      <div className="pane" style={{ padding:'14px 18px' }}>
        <ColoredToken size={13}/>
      </div>

      {/* Arrow */}
      <div style={{ display:'flex', justifyContent:'center' }}>
        <div style={{ width:32, height:32, borderRadius:'50%', background:'var(--surface)', border:'1px solid var(--border)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--text-3)' }}>
          <Icons.ArrowDown size={14}/>
        </div>
      </div>

      {/* Two stacked sections side by side */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1.5fr', gap:12, flex:1, minHeight:0 }}>
        <div className="pane" style={{ padding:'16px 20px', display:'flex', flexDirection:'column', gap:12 }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
            <div style={{ display:'flex', alignItems:'center', gap:8 }}>
              <span style={{ width:24, height:24, borderRadius:6, background:'oklch(0.96 0.04 25)', color:'oklch(0.55 0.18 25)', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:13 }}>H</span>
              <div>
                <div style={{ fontSize:14, fontWeight:600 }}>Cabeçalho</div>
                <div style={{ fontSize:11, color:'var(--text-3)' }}>Como o token foi assinado</div>
              </div>
            </div>
          </div>
          <HighlightedJson text={HEADER_OBJ}/>
          <div className="divider divider-h"/>
          <div className="label" style={{ marginBottom:-4 }}>Algoritmo</div>
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <span className="pill" style={{ background:'oklch(0.96 0.04 25)', color:'oklch(0.55 0.18 25)' }}>HS256</span>
            <span style={{ fontSize:12, color:'var(--text-3)' }}>HMAC + SHA-256 · simétrico</span>
          </div>
        </div>

        <div className="pane" style={{ padding:'16px 20px', display:'flex', flexDirection:'column', gap:12, minHeight:0 }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
            <div style={{ display:'flex', alignItems:'center', gap:8 }}>
              <span style={{ width:24, height:24, borderRadius:6, background:'oklch(0.96 0.04 290)', color:'oklch(0.50 0.18 290)', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:13 }}>P</span>
              <div>
                <div style={{ fontSize:14, fontWeight:600 }}>Payload</div>
                <div style={{ fontSize:11, color:'var(--text-3)' }}>Identidade e claims</div>
              </div>
            </div>
            <span className="chip">8 claims</span>
          </div>
          <div style={{ flex:1, minHeight:0, overflow:'auto', padding:'10px 14px', background:'var(--surface)', borderRadius:6 }}>
            <HighlightedJson text={PAYLOAD_OBJ}/>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:8 }}>
            <div style={{ padding:'10px 12px', background:'var(--surface)', borderRadius:6 }}>
              <div className="label" style={{ fontSize:10 }}>Emitido</div>
              <div style={{ fontSize:13, fontWeight:600, marginTop:2 }}>há 3 min</div>
            </div>
            <div style={{ padding:'10px 12px', background:'var(--add-soft)', borderRadius:6 }}>
              <div className="label" style={{ fontSize:10, color:'var(--add)' }}>Expira em</div>
              <div style={{ fontSize:13, fontWeight:600, color:'var(--add)', marginTop:2 }}>57 minutos</div>
            </div>
            <div style={{ padding:'10px 12px', background:'var(--surface)', borderRadius:6 }}>
              <div className="label" style={{ fontSize:10 }}>Audience</div>
              <div className="mono" style={{ fontSize:13, fontWeight:600, marginTop:2 }}>api.v4</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// V3 — Inspector with claims table + signature panel
// ============================================================
function JwtV3() {
  return (
    <div className="jwt" style={{ padding:24, height:'100%', display:'flex', flexDirection:'column', gap:14 }}>
      <JwtStyles />
      <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between' }}>
        <div>
          <div style={{ fontSize:18, fontWeight:600, letterSpacing:'-0.01em' }}>Inspetor de claims</div>
          <div style={{ fontSize:12.5, color:'var(--text-3)', marginTop:2 }}>Tabela explicada de cada claim · diferencia claims padrão (RFC 7519) das customizadas.</div>
        </div>
        <div style={{ display:'flex', gap:8 }}>
          <button className="btn"><Icons.Refresh size={13}/> Limpar</button>
          <button className="btn"><Icons.Upload size={13}/> Colar token</button>
        </div>
      </div>

      {/* Compact token strip */}
      <div className="pane" style={{ padding:'10px 16px', display:'flex', alignItems:'center', gap:14 }}>
        <Icons.Lock size={14}/>
        <div style={{ flex:1, minWidth:0, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>
          <ColoredToken size={12}/>
        </div>
        <div style={{ display:'flex', gap:14, alignItems:'center' }}>
          <span className="chip">{JWT_FULL.length} caracteres</span>
          <span className="pill pill-ok"><Icons.Check size={10}/> Estrutura OK</span>
        </div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1.7fr 1fr', gap:14, flex:1, minHeight:0 }}>
        {/* Claims table */}
        <div className="pane" style={{ display:'flex', flexDirection:'column', overflow:'hidden' }}>
          <div style={{ display:'grid', gridTemplateColumns:'80px 110px 1fr 70px', padding:'10px 16px', background:'var(--surface)', borderBottom:'1px solid var(--border)' }}>
            <div className="label" style={{ fontSize:10.5 }}>Tipo</div>
            <div className="label" style={{ fontSize:10.5 }}>Claim</div>
            <div className="label" style={{ fontSize:10.5 }}>Valor decodificado</div>
            <div className="label" style={{ fontSize:10.5, textAlign:'right' }}>Ações</div>
          </div>
          <div style={{ flex:1, overflow:'auto' }}>
            {CLAIMS.map((c, i) => (
              <div key={c.k} style={{
                display:'grid',
                gridTemplateColumns:'80px 110px 1fr 70px',
                padding:'11px 16px', borderBottom:'1px solid var(--border)',
                alignItems:'center',
                background: c.accent === 'add' ? 'var(--add-soft)' : '#fff',
              }}>
                <div>
                  <span className="pill" style={{
                    background: c.std ? 'var(--accent-soft)' : 'var(--surface-2)',
                    color: c.std ? 'var(--accent)' : 'var(--text-3)',
                  }}>{c.std ? 'Padrão' : 'Custom'}</span>
                </div>
                <div>
                  <div className="mono" style={{ fontSize:13, fontWeight:600, color:'var(--text)' }}>{c.k}</div>
                  <div style={{ fontSize:10.5, color:'var(--text-3)' }}>{c.label}</div>
                </div>
                <div>
                  {c.isArr ? (
                    <div style={{ display:'flex', gap:5 }}>
                      {c.val.map(v => <span key={v} className="pill" style={{ background:'oklch(0.96 0.04 290)', color:'oklch(0.50 0.18 290)' }}>{v}</span>)}
                    </div>
                  ) : (
                    <span className="mono" style={{ fontSize:12.5, color:'var(--text)' }}>{c.val}</span>
                  )}
                  <div style={{ fontSize:11, color: c.accent === 'add' ? 'var(--add)' : 'var(--text-3)', marginTop:2 }}>{c.desc}</div>
                </div>
                <div style={{ display:'flex', justifyContent:'flex-end', gap:8, color:'var(--text-3)' }}>
                  <Icons.Eye2 size={12}/>
                  <Icons.Copy size={12}/>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right column: signature + security */}
        <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
          <div className="pane" style={{ padding:'16px 20px' }}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:10 }}>
              <div style={{ fontWeight:600 }}>Assinatura</div>
              <span className="pill pill-ok"><Icons.Check size={11}/> Válida</span>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
              <div>
                <div className="label" style={{ marginBottom:4 }}>Algoritmo</div>
                <div className="mono" style={{ fontSize:14, fontWeight:600 }}>HS256</div>
              </div>
              <div>
                <div className="label" style={{ marginBottom:4 }}>Tipo</div>
                <div style={{ fontSize:13, fontWeight:500 }}>Simétrico</div>
              </div>
            </div>
            <div style={{ marginTop:12 }}>
              <div className="label" style={{ marginBottom:6 }}>Segredo</div>
              <div style={{ padding:'8px 10px', border:'1px solid var(--border-strong)', borderRadius:6, fontFamily:'var(--mono)', fontSize:12, display:'flex', alignItems:'center', gap:8 }}>
                <span style={{ flex:1, color:'var(--text-3)' }}>••••••••••••••••••</span>
                <Icons.Eye2 size={12}/>
              </div>
            </div>
          </div>

          <div className="pane" style={{ padding:'14px 18px' }}>
            <div className="label" style={{ marginBottom:8 }}>Validações</div>
            {[
              ['Estrutura (3 segmentos)', true],
              ['Base64URL válido',        true],
              ['Assinatura HMAC',         true],
              ['Não expirou (exp)',       true],
              ['Já válido (nbf)',         true],
              ['Audience confere',        false],
            ].map(([l, ok]) => (
              <div key={l} style={{ display:'flex', alignItems:'center', gap:8, padding:'5px 0', fontSize:12.5 }}>
                <span style={{
                  width:16, height:16, borderRadius:'50%',
                  background: ok ? 'var(--add)' : 'var(--warn-soft)',
                  color: ok ? '#fff' : 'var(--warn)',
                  display:'flex', alignItems:'center', justifyContent:'center',
                }}>
                  {ok ? <Icons.Check size={9}/> : <Icons.X size={9}/>}
                </span>
                <span style={{ color: ok ? 'var(--text)' : 'var(--warn)' }}>{l}</span>
              </div>
            ))}
          </div>

          <div className="pane" style={{ padding:'14px 18px', background:'var(--warn-soft)', borderColor:'oklch(0.85 0.08 75)', flex:1 }}>
            <div style={{ display:'flex', alignItems:'flex-start', gap:8 }}>
              <Icons.Sparkle size={13} sw={2}/>
              <div style={{ fontSize:12, color:'var(--warn)', lineHeight:1.5 }}>
                <b>Audience inesperada.</b> O token foi emitido para <span className="mono">api.v4</span>, mas você está em <span className="mono">api.v3</span>. Revise o serviço de origem.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// V4 — Compare two tokens side by side (diff)
// ============================================================
function JwtV4() {
  const tokenA = JWT_FULL;
  const tokenB = JWT_FULL.replace('Lkv8wK2', 'Mnp9xL3') + '_old';
  const payloadB = `{
  "sub": "837fe-22a",
  "name": "Lucas P.",
  "email": "lucas@exemplo.br",
  "roles": ["editor"],
  "iat": 1737540000,
  "exp": 1737543600,
  "iss": "https://exemplo.br",
  "aud": "api.v3"
}`;
  return (
    <div className="jwt" style={{ padding:24, height:'100%', display:'flex', flexDirection:'column', gap:14 }}>
      <JwtStyles />
      <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between' }}>
        <div>
          <div style={{ fontSize:18, fontWeight:600, letterSpacing:'-0.01em' }}>Comparar dois tokens</div>
          <div style={{ fontSize:12.5, color:'var(--text-3)', marginTop:2 }}>Útil para depurar refresh, ver o que mudou entre versões ou comparar produção × staging.</div>
        </div>
        <div style={{ display:'flex', gap:8 }}>
          <button className="btn"><Icons.ArrowLeftRight size={13}/> Trocar</button>
          <button className="btn"><Icons.Trash size={13}/> Limpar</button>
        </div>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14, flex:1, minHeight:0 }}>
        {/* TOKEN A */}
        <div className="pane" style={{ display:'flex', flexDirection:'column', overflow:'hidden' }}>
          <div style={{ padding:'10px 16px', display:'flex', alignItems:'center', gap:10, borderBottom:'1px solid var(--border)', background:'var(--surface)' }}>
            <span style={{ width:22, height:22, borderRadius:6, background:'var(--accent-soft)', color:'var(--accent)', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:12 }}>A</span>
            <div style={{ fontSize:13, fontWeight:600 }}>Token atual</div>
            <span className="pill pill-ok"><Icons.Check size={10}/> Válido</span>
            <div style={{ flex:1 }}/>
            <span style={{ fontSize:11, color:'var(--text-3)' }}>iat: há 3 min · exp: em 57 min</span>
          </div>
          <div style={{ padding:'12px 16px', borderBottom:'1px solid var(--border)' }}>
            <div className="tok" style={{ fontSize:11.5, maxHeight:48, overflow:'hidden' }}>
              <ColoredToken size={11.5}/>
            </div>
          </div>
          <div style={{ flex:1, minHeight:0, overflow:'auto', padding:'14px 16px' }}>
            <div className="label" style={{ marginBottom:8 }}>Payload</div>
            <div className="json">
              <div>{'{'}</div>
              <div>  <span className="k">"sub"</span><span className="p">: </span><span className="s">"837fe-22a"</span><span className="p">,</span></div>
              <div>  <span className="k">"name"</span><span className="p">: </span><span className="s">"Lucas P."</span><span className="p">,</span></div>
              <div>  <span className="k">"email"</span><span className="p">: </span><span className="s">"lucas@exemplo.br"</span><span className="p">,</span></div>
              <div style={{ background:'var(--add-soft)', margin:'0 -16px', padding:'0 16px' }}>
                <span className="p" style={{ color:'var(--add)', fontWeight:700 }}>+ </span>
                <span className="k">"roles"</span><span className="p">: </span><span className="s">["admin", "editor"]</span><span className="p">,</span>
              </div>
              <div style={{ background:'var(--add-soft)', margin:'0 -16px', padding:'0 16px' }}>
                <span className="p" style={{ color:'var(--add)', fontWeight:700 }}>+ </span>
                <span className="k">"iat"</span><span className="p">: </span><span className="n">1737543600</span><span className="p">,</span>
              </div>
              <div style={{ background:'var(--add-soft)', margin:'0 -16px', padding:'0 16px' }}>
                <span className="p" style={{ color:'var(--add)', fontWeight:700 }}>+ </span>
                <span className="k">"exp"</span><span className="p">: </span><span className="n">1737547200</span><span className="p">,</span>
              </div>
              <div>  <span className="k">"iss"</span><span className="p">: </span><span className="s">"https://exemplo.br"</span><span className="p">,</span></div>
              <div style={{ background:'var(--add-soft)', margin:'0 -16px', padding:'0 16px' }}>
                <span className="p" style={{ color:'var(--add)', fontWeight:700 }}>+ </span>
                <span className="k">"aud"</span><span className="p">: </span><span className="s">"api.v4"</span>
              </div>
              <div>{'}'}</div>
            </div>
          </div>
        </div>

        {/* TOKEN B */}
        <div className="pane" style={{ display:'flex', flexDirection:'column', overflow:'hidden' }}>
          <div style={{ padding:'10px 16px', display:'flex', alignItems:'center', gap:10, borderBottom:'1px solid var(--border)', background:'var(--surface)' }}>
            <span style={{ width:22, height:22, borderRadius:6, background:'var(--del-soft)', color:'var(--del)', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:12 }}>B</span>
            <div style={{ fontSize:13, fontWeight:600 }}>Token anterior</div>
            <span className="pill pill-err"><Icons.X size={10}/> Expirado</span>
            <div style={{ flex:1 }}/>
            <span style={{ fontSize:11, color:'var(--text-3)' }}>expirou há 3 min</span>
          </div>
          <div style={{ padding:'12px 16px', borderBottom:'1px solid var(--border)' }}>
            <div className="tok" style={{ fontSize:11.5, maxHeight:48, overflow:'hidden', wordBreak:'break-all', color:'var(--text-3)' }}>
              {tokenB.slice(0, 200)}…
            </div>
          </div>
          <div style={{ flex:1, minHeight:0, overflow:'auto', padding:'14px 16px' }}>
            <div className="label" style={{ marginBottom:8 }}>Payload</div>
            <div className="json">
              <div>{'{'}</div>
              <div>  <span className="k">"sub"</span><span className="p">: </span><span className="s">"837fe-22a"</span><span className="p">,</span></div>
              <div>  <span className="k">"name"</span><span className="p">: </span><span className="s">"Lucas P."</span><span className="p">,</span></div>
              <div>  <span className="k">"email"</span><span className="p">: </span><span className="s">"lucas@exemplo.br"</span><span className="p">,</span></div>
              <div style={{ background:'var(--del-soft)', margin:'0 -16px', padding:'0 16px' }}>
                <span className="p" style={{ color:'var(--del)', fontWeight:700 }}>− </span>
                <span className="k">"roles"</span><span className="p">: </span><span className="s">["editor"]</span><span className="p">,</span>
              </div>
              <div style={{ background:'var(--del-soft)', margin:'0 -16px', padding:'0 16px' }}>
                <span className="p" style={{ color:'var(--del)', fontWeight:700 }}>− </span>
                <span className="k">"iat"</span><span className="p">: </span><span className="n">1737540000</span><span className="p">,</span>
              </div>
              <div style={{ background:'var(--del-soft)', margin:'0 -16px', padding:'0 16px' }}>
                <span className="p" style={{ color:'var(--del)', fontWeight:700 }}>− </span>
                <span className="k">"exp"</span><span className="p">: </span><span className="n">1737543600</span><span className="p">,</span>
              </div>
              <div>  <span className="k">"iss"</span><span className="p">: </span><span className="s">"https://exemplo.br"</span><span className="p">,</span></div>
              <div style={{ background:'var(--del-soft)', margin:'0 -16px', padding:'0 16px' }}>
                <span className="p" style={{ color:'var(--del)', fontWeight:700 }}>− </span>
                <span className="k">"aud"</span><span className="p">: </span><span className="s">"api.v3"</span>
              </div>
              <div>{'}'}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Diff summary */}
      <div className="pane" style={{ padding:'12px 18px', display:'flex', alignItems:'center', gap:18 }}>
        <div className="label">Resumo da diferença</div>
        <div style={{ display:'flex', gap:6 }}>
          <span className="pill" style={{ background:'var(--add-soft)', color:'var(--add)' }}>+ admin nos roles</span>
          <span className="pill" style={{ background:'var(--add-soft)', color:'var(--add)' }}>+1 h em exp</span>
          <span className="pill" style={{ background:'var(--add-soft)', color:'var(--add)' }}>+ aud: api.v4</span>
        </div>
        <div style={{ flex:1 }}/>
        <span style={{ fontSize:11.5, color:'var(--text-3)' }}>2 claims adicionadas · 3 modificadas · 5 inalteradas</span>
      </div>
    </div>
  );
}

Object.assign(window, { JwtV1, JwtV2, JwtV3, JwtV4 });
