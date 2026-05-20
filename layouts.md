# Layouts — Mapeamento Completo

> Data: 2026-05-19
> Objetivo: Mapear cada ferramenta → wrapper de layout, identificar padrões duplicados e oportunidades de consolidação.

---

## 1. Wrappers Existentes (`src/components/shared/`)

### 1.1 LayoutA — 3 colunas (sidebar | main | sidebar)

| Propriedade | Valor |
|---|---|
| **Arquivo** | `layout-a.tsx` |
| **Grid** | `lg:grid-cols-[280px_1fr_300px]` (mobile: 1 col) |
| **Borda container** | `rounded-lg border border-border` |
| **Header** | `px-4 py-3 bg-card border-b` (opcional) |
| **Left aside** | `bg-card border-b lg:border-b-0 lg:border-r` |
| **Center main** | `bg-muted/40 lg:min-h-110` |
| **Right aside** | `bg-card border-t lg:border-t-0 lg:border-l` |
| **Footer** | `border-t bg-muted/40 px-4 py-2` (opcional) |
| **Radius** | `rounded-lg` (8px) |

### 1.2 LayoutB — 2 colunas (form | result sticky)

| Propriedade | Valor |
|---|---|
| **Arquivo** | `layout-b.tsx` |
| **Grid** | `lg:grid-cols-[1fr_360px]` (mobile: 1 col) |
| **Borda container** | **NENHUMA** — wrapper não tem borda |
| **Header** | **NENHUM** |
| **Right panel** | `lg:sticky lg:top-[calc(3.5rem+1px)]` + `rounded-md border bg-card p-4` |
| **Footer** | **NENHUM** |
| **Radius** | `rounded-md` (6px) só no painel direito |

**Sub-componentes associados** (`layout-b/`):
- `chip.tsx` — badges com tons (neutral, warn, success, danger)
- `result-row.tsx` — linhas label/value
- `section-label.tsx` — labels de seção (`text-[11px] font-semibold uppercase tracking-wider`)

### 1.3 LayoutC — 2 colunas lado a lado (input | output)

| Propriedade | Valor |
|---|---|
| **Arquivo** | `layout-c.tsx` |
| **Grid** | `md:grid-cols-2` (mobile: 1 col) |
| **Borda container** | `rounded-sm border border-border` |
| **Toolbar** | `px-3 py-2.5 border-b` (opcional) |
| **Divisória** | `md:border-r` entre colunas |
| **Footer** | `col-span-full` (opcional) |
| **Bg** | `bg-card` |
| **Radius** | `rounded-sm` (4px) |
| **Swap button** | Posicionado absolute no centro (opcional) |

### 1.4 LayoutD — 2 colunas (main | sidebar) com header full-width

| Propriedade | Valor |
|---|---|
| **Arquivo** | `layout-d.tsx` |
| **Grid** | `1fr ${sidebarWidth}px` (default 240px) |
| **Borda container** | `rounded-sm border border-border` |
| **Header** | `px-4 py-2.5 border-b col-span-full` |
| **Main area** | `border-r` (customizável via `mainAreaClassName`) |
| **Sidebar** | `bg-muted/30 divide-y divide-border` |
| **Bg** | `bg-card` |
| **Radius** | `rounded-sm` (4px) |
| **Footer** | **NENHUM** |

### 1.5 LayoutE — Single column com estados (empty/loading/error/result)

| Propriedade | Valor |
|---|---|
| **Arquivo** | `layout-e.tsx` |
| **Layout** | Single column |
| **Borda container** | `rounded-lg border border-border bg-card` |
| **Search bar** | `border-b bg-muted/55 px-4 py-3` |
| **Footer actions** | `border-t bg-muted/40 px-4 py-2.5` (opcional) |
| **Empty state** | `min-h-[200px] border-dashed bg-muted/30 p-8` |
| **Loading state** | `min-h-[200px] border bg-muted/20` |
| **Error state** | `border-destructive/30 bg-destructive/5 p-4` |
| **Radius** | `rounded-lg` (8px) |

### 1.6 LayoutF — Form | Result (grid 1fr/360px) com container unificado

| Propriedade | Valor |
|---|---|
| **Arquivo** | `layout-f.tsx` |
| **Grid** | `lg:grid-cols-[1fr_360px]` (mobile: 1 col) |
| **Borda container** | `border border-border rounded-md overflow-hidden` |
| **Coluna form** | `bg-card flex flex-col h-full` |
| **Aside** | `lg:border-l max-lg:border-t border-border flex-col` |
| **Footer** | Gerenciado via `<FormFooter>` sub-componente |
| **Radius** | `rounded-md` (6px) |

**Sub-componentes associados** (`layout-b/`):
- `form-footer.tsx` — footer com info + reset + botão extra
- `warning-stripe.tsx` — faixa de aviso com ícone AlertTriangle
- `empty-state.tsx` — estado vazio centralizado
- `result-header.tsx` — cabeçalho com número grande + chip
- `copy-row.tsx` — botão de copiar resumo

### 1.7 LayoutG — Centralized tool (stopwatch, keep-awake, timers)

| Propriedade | Valor |
|---|---|
| **Arquivo** | `layout-g.tsx` |
| **Layout** | `flex flex-col items-center justify-center` |
| **Borda container** | `rounded-sm border border-border bg-card` |
| **Padding** | `px-6 py-10` |
| **Radius** | `rounded-sm` (4px) |

---

## 2. Mapeamento Ferramenta → Wrapper

### 2.1 LayoutA (17 ferramentas)

| # | Ferramenta | Arquivo principal |
|---|---|---|
| 1 | box-shadow | `box-shadow-generator.tsx` |
| 2 | color-contrast | `color-contrast-checker.tsx` |
| 3 | color-extract | `color-extractor.tsx` |
| 4 | color-palette | `color-palette.tsx` |
| 5 | compress-image | `compress-image.tsx` |
| 6 | custom-qr-code | `custom-qr-code.tsx` |
| 7 | css-grid-generator | `css-grid-generator.tsx` |
| 8 | face-blur | `face-blur.tsx` |
| 9 | favicon-generator | `favicon-shell.tsx` |
| 10 | flexbox-generator | `flexbox-generator.tsx` |
| 11 | gradient-generator | `gradient-generator.tsx` |
| 12 | image-cropper | `image-cropper.tsx` |
| 13 | placeholder-generator | `placeholder-generator.tsx` |
| 14 | regex-tester | `regex-tester.tsx` |
| 15 | resize-image | `resize-image.tsx` |
| 16 | svg-to-png | `svg-to-png.tsx` |

### 2.2 LayoutB (4 ferramentas)

| # | Ferramenta | Arquivo principal |
|---|---|---|
| 1 | credit-card-generator | `credit-card-generator.tsx` |
| 2 | meta-tag-generator | `meta-tag-generator.tsx` |
| 3 | password-generator | `password-generator.tsx` |
| 4 | termination-calculator | `termination-calculator-client.tsx` |

### 2.3 LayoutC (19 ferramentas)

| # | Ferramenta | Arquivo principal |
|---|---|---|
| 1 | base64 | `base64.tsx` |
| 2 | binary-converter | `binary-converter.tsx` |
| 3 | css-minifier | `css-minifier.tsx` |
| 4 | csv-json | `csv-json-converter.tsx` |
| 5 | csv-to-sql | `csv-to-sql.tsx` |
| 6 | hash-generator | `hash-generator.tsx` |
| 7 | image-base64 | `image-to-base64.tsx` |
| 8 | json-formatter | `json-formatter.tsx` |
| 9 | jwt-decoder | `jwt-decoder.tsx` |
| 10 | markdown-to-html | `markdown-to-html.tsx` |
| 11 | morse-converter | `morse-converter.tsx` |
| 12 | numero-por-extenso | `numero-por-extenso-client.tsx` |
| 13 | qr-reader | `qr-reader.tsx` |
| 14 | temperature-converter | `temperature-converter.tsx` |
| 15 | text-cipher | `text-cipher.tsx` |
| 16 | text-converter | `text-converter.tsx` |
| 17 | timestamp-converter | `timestamp-converter.tsx` |
| 18 | unit-converter | `unit-converter-client.tsx` |
| 19 | url-encoder | `url-encoder.tsx` |

### 2.4 LayoutD (19 ferramentas/arquivos)

| # | Ferramenta | Arquivo principal |
|---|---|---|
| 1 | character-counter | `character-counter.tsx` |
| 2 | cnpj-generator (gen) | `cnpj-generator.tsx` |
| 3 | cnpj-generator (val) | `cnpj-validator.tsx` |
| 4 | cpf-generator (gen) | `cpf-generator.tsx` |
| 5 | cpf-generator (val) | `cpf-validator.tsx` |
| 6 | csv-viewer | `csv-viewer.tsx` |
| 7 | decodificador-pix | `decodificador-pix-client.tsx` |
| 8 | google-preview | `google-preview-tool.tsx` |
| 9 | random-picker | `random-picker.tsx` |
| 10 | remove-duplicates | `remove-duplicates.tsx` |
| 11 | text-cleaner | `text-cleaner.tsx` |
| 12 | text-diff | `text-diff.tsx` |
| 13 | text-generator | `text-generator.tsx` |
| 14 | typing-test | `typing-test.tsx` |
| 15 | uuid-generator (gen) | `uuid-generator.tsx` |
| 16 | uuid-generator (val) | `uuid-validator.tsx` |
| 17 | whatsapp-formatter | `whatsapp-formatter.tsx` |
| 18 | whatsapp-link | `whatsapp-link-generator.tsx` |
| 19 | youtube-thumbnail | `downloader.tsx` |

### 2.5 LayoutE (6 ferramentas)

| # | Ferramenta | Arquivo principal |
|---|---|---|
| 1 | consulta-cep | `consulta-cep-client.tsx` |
| 2 | consulta-cnpj | `consulta-cnpj-client.tsx` |
| 3 | credit-card-generator (val) | `credit-card-validator.tsx` |
| 4 | tabela-fipe | `tabela-fipe-client.tsx` |
| 5 | validador-boleto | `validador-boleto-client.tsx` |

### 2.6 LayoutF (16 ferramentas — calculadoras + work-hours migradas)

| # | Ferramenta | Arquivo principal |
|---|---|---|
| 1 | age-calculator | `age-calculator-client.tsx` |
| 2 | batch-barcode | `batch-barcode.tsx` |
| 3 | bmi-calculator | `bmi-client.tsx` |
| 4 | business-days-calculator | `business-days-calculator.tsx` |
| 5 | christmas-bonus-calculator | `christmas-bonus-client.tsx` |
| 6 | compound-interest | `compound-interest-client.tsx` |
| 7 | csv-to-pdf | `csv-to-pdf.tsx` |
| 8 | fixed-income | `fixed-income-client.tsx` |
| 9 | loan-calculator | `loan-calculator-client.tsx` |
| 10 | mock-data | `mock-data-generator.tsx` |
| 11 | night-allowance | `night-allowance-content.tsx` |
| 12 | number-generator | `number-generator.tsx` |
| 13 | overtime-calculator | `overtime-calculator-client.tsx` |
| 14 | rescisao | `rescisao-client.tsx` |
| 15 | salary-calculator | `salary-client.tsx` |
| 16 | vacation-calculator | `vacation-client.tsx` |
| 17 | work-hours | `work-hours-calculator.tsx` |

### 2.7 LayoutG (2 ferramentas — centralizadas)

| # | Ferramenta | Arquivo principal |
|---|---|---|
| 1 | keep-awake | `keep-awake.tsx` |
| 2 | stopwatch | `stopwatch.tsx` |

---

## 3. Ferramentas SEM Wrapper (reimplementam layout inline)

### 3.1 Padrão "LayoutB inline" — Grid `1fr/360px` com borda própria **(MIGRADO → LayoutF)**

> **Status:** Todas as 15 ferramentas foram migradas para `<LayoutF>` + sub-componentes compartilhados.
> Veja seção 2.6 para o mapeamento atualizado.

| # | Ferramenta | Status |
|---|---|---|
| 1 | age-calculator | ✅ Migrado → LayoutF |
| 2 | batch-barcode | ✅ Migrado → LayoutF |
| 3 | bmi-calculator | ✅ Migrado → LayoutF |
| 4 | business-days-calculator | ✅ Migrado → LayoutF |
| 5 | christmas-bonus-calculator | ✅ Migrado → LayoutF |
| 6 | compound-interest | ✅ Migrado → LayoutF |
| 7 | csv-to-pdf | ✅ Migrado → LayoutF |
| 8 | fixed-income | ✅ Migrado → LayoutF |
| 9 | loan-calculator | ✅ Migrado → LayoutF |
| 10 | night-allowance | ✅ Migrado → LayoutF |
| 11 | number-generator | ✅ Migrado → LayoutF |
| 12 | overtime-calculator | ✅ Migrado → LayoutF |
| 13 | rescisao | ✅ Migrado → LayoutF |
| 14 | salary-calculator | ✅ Migrado → LayoutF |
| 15 | vacation-calculator | ✅ Migrado → LayoutF |

**Padrões duplicados nessas 15 ferramentas:**

| Padrão | Classes | Ocorrências |
|---|---|---|
| Container grid | `grid grid-cols-1 items-start lg:grid-cols-[1fr_360px]` | 15/15 |
| Container borda | `border rounded-md overflow-hidden` | 15/15 |
| Coluna form bg | `bg-card flex flex-col h-full` | 15/15 |
| Seções divide | `divide-y divide-border` | 15/15 |
| Padding seção | `p-5` | 15/15 |
| Footer | `border-t border-border bg-muted px-5 py-3` | 15/15 |
| Footer info | `text-[11.5px] text-muted-foreground` + ícone Info | 12/15 |
| Footer reset btn | `variant="ghost" size="sm"` + RotateCcw | 12/15 |
| Aside separator | `lg:border-l max-lg:border-t border-border` | 15/15 |
| Empty state | `flex flex-col items-center justify-center gap-2 p-6 text-center` | 15/15 |
| Result header | `p-4.5 bg-card border-b` | 10/15 |
| Result big number | `text-[32px] font-semibold leading-none tracking-tight` | 8/15 |
| Result label | `text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted-foreground` | 15/15 |
| Warning stripe | `border-t border-warning-line bg-warning-surface px-4.5 py-3 text-[11.5px]` + AlertTriangle | 9/15 |
| Copy button row | `flex gap-2 border-t border-border p-3` | 8/15 |
| SectionLabel import | `from "@/components/shared/layout-b/section-label"` | 15/15 |
| ResultRow import | `from "@/components/shared/layout-b/result-row"` | 12/15 |
| Chip import | `from "@/components/shared/layout-b/chip"` | 10/15 |

### 3.2 Padrão "Flex row" — 2 colunas flex sem grid **(MIGRADO)**

| # | Ferramenta | Wrapper |
|---|---|---|
| 1 | barcode-generator | ✅ Migrado → LayoutD |
| 2 | convert-image | ✅ Migrado → LayoutC |
| 3 | image-to-text | ✅ Migrado → LayoutC |

### 3.3 Padrão "Single column centered" **(MIGRADO → LayoutG)**

| # | Ferramenta | Wrapper |
|---|---|---|
| 1 | keep-awake | ✅ Migrado → LayoutG |
| 2 | stopwatch | ✅ Migrado → LayoutG |
| 3 | work-hours | ✅ Migrado → LayoutF |

### 3.4 Padrão "Card custom" **(MIGRADO → LayoutC)**

| # | Ferramenta | Wrapper |
|---|---|---|
| 1 | pdf/merge | ✅ Migrado → LayoutC |
| 2 | pdf/split | ✅ Migrado → LayoutC |
| 3 | pdf/compress | ✅ Migrado → LayoutC |
| 4 | percentage-calculator | Permanece inline — lista vertical de 7 calculadoras |

### 3.5 Padrão "Sections custom" **(PARCIALMENTE MIGRADO)**

| # | Ferramenta | Status |
|---|---|---|
| 1 | color-converter | Permanece inline — SV square + hue slider + format rows complexos |
| 2 | email-signature | Permanece inline — abas + form + preview + HTML output |
| 3 | receipt | ✅ Migrado → LayoutC |

### 3.6 Padrão "Dynamic import (canvas/editor)"

Estas usam `next/dynamic` com SSR false e loading spinner próprio:

| # | Ferramenta | Loading placeholder |
|---|---|---|
| 1 | checklist | `flex h-[400px] items-center justify-center rounded-md border border-border bg-card` |
| 2 | drawing-canvas | `flex h-[500px] items-center justify-center rounded-md border border-border bg-card` |
| 3 | inventario | `flex h-100 items-center justify-center rounded-md border border-border bg-card` |
| 4 | loyalty-card | `flex h-[400px] items-center justify-center rounded-md border border-border bg-card` |
| 5 | menu | `flex h-64 items-center justify-center text-muted-foreground text-sm` |

### 3.7 Padrão "Form complexo com preview"

| # | Ferramenta | Container wrapper |
|---|---|---|
| 1 | curriculo | `hidden lg:flex gap-8 items-start` — form `w-120 xl:w-160` + preview sticky |

---

## 4. Padrões Duplicados — Análise Detalhada

### 4.1 Footer de formulário (repetido em 15+ ferramentas)

```tsx
// Padrão encontrado em: age-calculator, bmi-calculator, batch-barcode,
// business-days-calculator, christmas-bonus-calculator, compound-interest,
// csv-to-pdf, fixed-income, loan-calculator, night-allowance, number-generator,
// overtime-calculator, rescisao, salary-calculator, vacation-calculator

<div className="flex items-center justify-between border-t border-border bg-muted px-5 py-3 mt-auto">
  <div className="flex items-center gap-1.5 text-[11.5px] text-muted-foreground">
    <Info size={12} />
    O cálculo é atualizado automaticamente
  </div>
  <Button type="button" variant="ghost" size="sm" onClick={handleReset}>
    <RotateCcw className="mr-1.5 h-3 w-3" />
    Resetar
  </Button>
</div>
```

**Oportunidade:** Mover para LayoutB como prop `footer` ou criar sub-componente `<FormFooter infoText="..." onReset={...} />`.

### 4.2 Warning stripe (repetido em 9+ ferramentas)

```tsx
// Encontrado em: bmi-calculator, christmas-bonus-calculator, compound-interest,
// fixed-income, loan-calculator, night-allowance, overtime-calculator,
// rescisao, salary-calculator, vacation-calculator

<div className="flex items-start gap-2 border-t border-warning-line bg-warning-surface px-4.5 py-3 text-[11.5px] leading-relaxed text-muted-foreground">
  <AlertTriangle className="mt-px h-3.5 w-3.5 shrink-0 text-warning" />
  <span>Texto do aviso...</span>
</div>
```

**Oportunidade:** Sub-componente `<WarningStripe>Texto</WarningStripe>` em `layout-b/`.

### 4.3 Empty state (repetido em 15+ ferramentas)

```tsx
<div className="flex flex-col items-center justify-center gap-2 p-6 text-center">
  <p className="text-sm text-muted-foreground">
    Preencha os dados para ver o resultado
  </p>
</div>
```

**Oportunidade:** Sub-componente `<EmptyState text="..." />` em `layout-b/`.

### 4.4 Result header com big number (repetido em 8+ ferramentas)

```tsx
<div className="p-4.5 bg-card border-b">
  <div className="mb-2 flex items-center justify-between">
    <span className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
      Salário líquido
    </span>
    <Chip tone="success">Estimativa</Chip>
  </div>
  <div className="flex items-baseline gap-1 font-mono">
    <span className="text-sm font-medium text-muted-foreground">R$</span>
    <span className="text-[32px] font-semibold leading-none tracking-tight text-foreground">
      {split.integer}
    </span>
    <span className="text-lg font-medium leading-none text-muted-foreground">
      ,{split.cents}
    </span>
  </div>
</div>
```

**Oportunidade:** Sub-componente `<ResultHeader label="..." chip="Estimativa" prefix="R$" integer="..." cents="..." />`.

### 4.5 Copy button row (repetido em 8+ ferramentas)

```tsx
<div className="flex gap-2 border-t border-border p-3">
  <CopyButton text={buildSummary()} label="Copiar resumo" feedbackText="Copiado" variant="outline" />
</div>
```

**Oportunidade:** Sub-componente `<CopyRow text={...} label="..." />` em `layout-b/`.

### 4.6 Container grid duplicado (15 ferramentas)

```tsx
<div className="grid grid-cols-1 items-start lg:grid-cols-[1fr_360px] border rounded-md overflow-hidden">
```

**Oportunidade:** LayoutB deveria ter `border rounded-md overflow-hidden` no wrapper. Atualmente não tem.

### 4.7 Aside separator (repetido em 15+ ferramentas)

```tsx
<aside className="flex h-full lg:border-l max-lg:border-t border-border flex-col">
```

**Oportunidade:** Já deveria estar no LayoutB.

---

## 5. Inconsistências entre Wrappers

### 5.1 Radius (unificado → `rounded-md`)

| Wrapper | Radius | Status |
|---|---|---|
| LayoutA | `rounded-md` (6px) | ✅ Unificado |
| LayoutB | `rounded-md` (6px) | ✅ Já era |
| LayoutC | `rounded-md` (6px) | ✅ Unificado |
| LayoutD | `rounded-md` (6px) | ✅ Unificado |
| LayoutE | `rounded-md` (6px) | ✅ Unificado |
| LayoutF | `rounded-md` (6px) | ✅ Já era |
| LayoutG | `rounded-md` (6px) | ✅ Unificado |

### 5.2 Header padding

| Wrapper | Header padding |
|---|---|
| LayoutA | `px-4 py-3` |
| LayoutD | `px-4 py-2.5` |
| LayoutC (toolbar) | `px-3 py-2.5` |
| LayoutE (search) | `px-4 py-3` |
| Inline B (SectionLabel sections) | `p-5` |

### 5.3 Footer padding (unificado → `px-4 py-2.5`)

| Wrapper | Footer padding | Status |
|---|---|---|
| LayoutA | `px-4 py-2.5` | ✅ Unificado |
| LayoutE | `px-4 py-2.5` | ✅ Já era |
| Inline B | `px-5 py-3` | Ajustar em migração futura |

### 5.4 Borda no wrapper

| Wrapper | Tem borda? |
|---|---|
| LayoutA | Sim |
| LayoutB | **Não** |
| LayoutC | Sim |
| LayoutD | Sim |
| LayoutE | Sim |
| LayoutF | Sim |
| LayoutG | Sim |
| Inline B | Sim (todas as 15) |

---

## 6. Categorias de Ferramentas

### 6.1 Docs e Formulários (excluídas do mapeamento)

- `curriculo` — builder complexo com form + preview
- `email-signature` — form com abas + preview
- `receipt` — form + preview lado a lado
- `inventario` — editor canvas (dynamic import)
- `ordem-servico` — editor canvas (dynamic import)
- `checklist` — editor canvas (dynamic import)
- `loyalty-card` — editor canvas (dynamic import)
- `menu` — editor canvas (dynamic import)
- `drawing-canvas` — canvas puro (dynamic import)

### 6.2 Calculadoras (padrão LayoutF — migradas)

age-calculator, bmi-calculator, business-days-calculator, christmas-bonus-calculator, compound-interest, csv-to-pdf, fixed-income, loan-calculator, night-allowance, number-generator, overtime-calculator, rescisao, salary-calculator, vacation-calculator, batch-barcode, mock-data, work-hours

**17 calculadoras** migradas para `<LayoutF>` + sub-componentes: `<FormFooter>`, `<WarningStripe>`, `<EmptyState>`, `<ResultHeader>`, `<CopyRow>`.

### 6.3 Conversores (padrão LayoutC)

base64, binary-converter, convert-image, css-minifier, csv-json, csv-to-sql, hash-generator, image-base64, image-to-text, json-formatter, jwt-decoder, markdown-to-html, morse-converter, temperature-converter, text-cipher, text-converter, timestamp-converter, unit-converter, url-encoder, receipt

### 6.4 Geradores (padrão LayoutD)

barcode-generator, character-counter, cnpj-generator, cpf-generator, random-picker, remove-duplicates, text-cleaner, text-diff, text-generator, typing-test, uuid-generator, whatsapp-formatter, whatsapp-link, youtube-thumbnail

### 6.5 Consultas API (padrão LayoutE)

consulta-cep, consulta-cnpj, tabela-fipe, validador-boleto, credit-card-validator

### 6.6 Visual/Design (padrão LayoutA)

box-shadow, color-contrast, color-extract, color-palette, compress-image, custom-qr-code, css-grid-generator, face-blur, favicon-generator, flexbox-generator, gradient-generator, image-cropper, placeholder-generator, regex-tester, resize-image, svg-to-png

### 6.7 Centralizadas (padrão LayoutG)

keep-awake, stopwatch

---

## 7. Recomendações de Consolidação

### 7.1 ~~Corrigir LayoutB para cobrir 15 ferramentas inline~~ → RESOLVIDO

Todas as 15+ ferramentas inline foram migradas para LayoutF (calculadoras) ou LayoutG (centralizadas).

### 7.2 Criar sub-componentes em `layout-b/` → RESOLVIDO

Sub-componentes já existem e são usados pelas 17 ferramentas LayoutF.

### 7.3 ~~Unificar radius~~ → RESOLVIDO

Todos os wrappers agora usam `rounded-md` (6px).

### 7.4 ~~Unificar padding de footer~~ → RESOLVIDO

LayoutA e LayoutE agora usam `px-4 py-2.5`.

### 7.5 Ferramentas que migraram para wrappers (sessão 2026-05-19)

| Ferramenta | Wrapper anterior | Wrapper atual |
|---|---|---|
| receipt | Grid inline 2 cols | LayoutC |
| work-hours | Single column | LayoutF |
| barcode-generator | Flex inline | LayoutD |
| convert-image | Flex inline | LayoutC |
| image-to-text | Flex inline | LayoutC |
| pdf/merge | Card custom | LayoutC |
| pdf/split | Card custom | LayoutC |
| pdf/compress | Card custom | LayoutC |
| keep-awake | Single column | LayoutG (novo) |
| stopwatch | Single column | LayoutG (novo) |

### 7.6 Ferramentas que permanecem inline (justificativa)

| Ferramenta | Motivo |
|---|---|
| color-converter | SV square + hue slider + 11 format rows — layout altamente especializado |
| email-signature | 6 abas + form + preview + HTML output — complexo demais para wrapper genérico |
| percentage-calculator | Lista vertical de 7 calculadoras com prose inputs — padrão único |

---

## 8. Resumo Numérico

| Métrica | Valor |
|---|---|
| Total de ferramentas | 93 |
| Com wrapper LayoutA-G | 90 |
| Sem wrapper (inline) | 3 |
| Docs/Formulários (excluídas) | 9 |
| Restantes sem wrapper | 3 (color-converter, email-signature, percentage-calculator) |
| Calculadoras LayoutF | 17 |
| Conversores LayoutC | 22 |
| Geradores LayoutD | 14 |
| Consultas LayoutE | 6 |
| Visual LayoutA | 16 |
| LayoutB oficial | 4 |
| Centralizadas LayoutG | 2 |

### Linhas de código duplicadas eliminadas

| Padrão | Linhas × ferramenta | Ferramentas | Total |
|---|---|---|---|
| Footer form | ~8 | 15 | ~120 |
| Warning stripe | ~6 | 9 | ~54 |
| Empty state | ~5 | 15 | ~75 |
| Result header | ~12 | 8 | ~96 |
| Copy row | ~4 | 8 | ~32 |
| Container grid | ~3 | 15 | ~45 |
| Aside separator | ~2 | 15 | ~30 |
| Flex row container | ~4 | 3 | ~12 |
| PDF card container | ~6 | 3 | ~18 |
| Centered tool wrapper | ~3 | 2 | ~6 |
| **Total eliminado** | | | **~488 linhas** |

---

## 9. Sub-componentes Compartilhados Existentes

| Componente | Localização | Uso |
|---|---|---|
| `SectionLabel` | `layout-b/section-label.tsx` | 30+ ferramentas (inclusive sem LayoutB) |
| `ResultRow` | `layout-b/result-row.tsx` | 20+ ferramentas |
| `Chip` | `layout-b/chip.tsx` | 15+ ferramentas |
| `CopyButton` | `shared/copy-button.tsx` | 20+ ferramentas |
| `CopyRow` | `layout-b/copy-row.tsx` | 8+ ferramentas (LayoutF) |
| `FormFooter` | `layout-b/form-footer.tsx` | 15 ferramentas (LayoutF) |
| `WarningStripe` | `layout-b/warning-stripe.tsx` | 9+ ferramentas (LayoutF) |
| `EmptyState` | `layout-b/empty-state.tsx` | 15 ferramentas (LayoutF) |
| `ResultHeader` | `layout-b/result-header.tsx` | 8+ ferramentas (LayoutF) |
| `ResultBox` | `shared/result-box.tsx` | keep-awake, stopwatch, convert-image, work-hours |
| `Slider` | `shared/slider.tsx` | keep-awake, convert-image, email-signature |
| `OptionSwitch` | `shared/option-switch.tsx` | 10+ ferramentas |
| `NumberInput` | `shared/number-input.tsx` | 12+ ferramentas |
| `PaneHeader` | `shared/pane-header.tsx` | mock-data |
| `ImageDropzone` | `shared/image-dropzone.tsx` | convert-image |
| `ImageUploader` | `shared/image-uploader.tsx` | curriculo |

## 10. Wrappers — Tabela Resumo

| Wrapper | Padrão | Ferramentas |
|---|---|---|
| LayoutA | 3 colunas (sidebar \| main \| sidebar) | 16 |
| LayoutB | 2 colunas (form \| result sticky) | 4 |
| LayoutC | 2 colunas lado a lado (input \| output) | 22 |
| LayoutD | 2 colunas (main \| sidebar) com header | 14 |
| LayoutE | Single column com estados | 6 |
| LayoutF | Form \| Result (grid 1fr/360px) | 17 |
| LayoutG | Centralized tool | 2 |
| **Total com wrapper** | | **81** |
