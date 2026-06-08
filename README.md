# Portfólio — Nícolas Monteiro

Portfólio profissional (React + Vite + Tailwind). Foco em carreira em dados/estatística com seção compacta de serviços para a área da saúde.

**URL:** [nicolasmonteiro-portfolio.vercel.app](https://nicolasmonteiro-portfolio.vercel.app)

## Desenvolvimento local

**Pré-requisitos:** Node.js 18+

```bash
cd "portfólio web"
npm install
npm run dev
```

Abrir [http://localhost:5173](http://localhost:5173).

## Build de produção

```bash
npm run build
npm run preview
```

## Deploy no Vercel

1. Conectar repositório ou fazer deploy da pasta `portfólio web`
2. **Root Directory:** `portfólio web` (se repo monorepo) ou `.` (se repo só do portfólio)
3. **Framework Preset:** **Vite** — não Next.js
4. **Build Command:** `npm run build`
5. **Output Directory:** `dist`

O arquivo [`vercel.json`](vercel.json) força `framework: vite` e rewrite SPA.

> Se o deploy falhar com *"No Next.js version detected"*, vá em **Project Settings → General → Framework Preset** e altere de Next.js para **Vite** (ou Other).

### Variáveis de ambiente (opcional)

| Variável | Uso |
|----------|-----|
| `GEMINI_API_KEY` | ChatAssistant (não incluído no App por padrão) |

## Estrutura

```
portfólio web/
├── components/     # Hero, Experience, Services, Projects, Contact...
├── constants.ts    # Dados do currículo + planos de serviço
├── types.ts
├── App.tsx
└── vercel.json
```

## Atualizar conteúdo

Editar [`constants.ts`](constants.ts):

- `RESUME` — experiência, formação, highlights
- `SERVICES` — planos Setup, Básico, Pro
- `WHATSAPP_URL` — link de contato

## Integração com prospecção

As mensagens WhatsApp geradas por `apps/prospeccao` incluem automaticamente:

```
nicolasmonteiro-portfolio.vercel.app
```

Configurado em [`templates/mensagens/regras.yaml`](../templates/mensagens/regras.yaml).
