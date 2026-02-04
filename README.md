# Restaurante - Site de Vendas e Cardápio Online

Aplicação web moderna para restaurante com cardápio online, carrinho de compras, envio de pedidos pelo WhatsApp, **CRM**, **automações**, **campanhas** e **dashboard administrativo**.

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Prisma ORM** + **SQLite**
- **Lucide React** (ícones)
- **Recharts** (gráficos no admin)
- **node-cron** (automações)

## Funcionalidades

### Cliente
- Home com hero section e CTA
- Cardápio com produtos do banco
- Filtro por categoria
- Carrinho (adicionar, alterar quantidade, remover)
- Checkout com nome, telefone, endereço, observações e **cupom de desconto**
- Botão "Enviar pedido pelo WhatsApp" com mensagem automática
- Layout responsivo (mobile-first)
- Navbar e footer

### Admin (`/admin`)
- Login simples (e-mail e senha)
- Dashboard com resumo e lista de pedidos
- Alterar status do pedido (pendente, confirmado, entregue, cancelado)
- CRUD de produtos (nome, descrição, preço, categoria, imagem, disponibilidade)
- CRUD de categorias
- Upload de imagem para produtos
- **Clientes (CRM):** tabela com métricas, filtros e status (ativo, inativo, VIP, domingueiro)
- **Campanhas:** envio de mensagens WhatsApp em massa com segmentação
- **Métricas:** gráficos de vendas por dia, receita, ticket médio, clientes ativos
- **Cupons:** criar cupons (percentual ou valor fixo, validade, máximo de usos)

---

## CRM (Clientes)

- Cada pedido associa o cliente pelo **telefone** (cria ou atualiza o cadastro).
- Métricas calculadas automaticamente: **total de pedidos**, **total gasto**, **ticket médio**, **último pedido**.
- Status sugerido automaticamente:
  - **active** – compra recente
  - **inactive** – sem compra há mais de 7 dias
  - **vip** – 10+ pedidos
  - **sundayRegular** – costuma comprar aos domingos
- No admin é possível alterar o status manualmente e filtrar por status ou buscar por nome/telefone.

**Arquivos:** `src/lib/crm.ts`, `src/services/crm.ts`, `src/app/api/customers/`, `src/app/admin/(dashboard)/clientes/`.

---

## WhatsApp (bot / envio)

- Serviço em **modo mock** por padrão: mensagens são logadas no console e registradas em `MessageLog`.
- Para integrar com a **WhatsApp Cloud API**, configure a variável `WHATSAPP_MOCK=false` e implemente o envio real em `src/services/whatsapp.ts`.

**Endpoints:**
- `POST /api/whatsapp/send` (requer login admin)
  - Body: `{ "phone": "5511999999999", "text": "Olá!" }`
  - Ou: `{ "phone": "...", "template": "Oi {{nome}}!", "variables": { "nome": "João" } }`

**Arquivos:** `src/services/whatsapp.ts`, `src/app/api/whatsapp/send/route.ts`.

---

## Automações (cron)

As automações rodam ao chamar **GET /api/cron/run** com autenticação (header `Authorization: Bearer <CRON_SECRET>` ou query `?secret=<CRON_SECRET>`).

1. **Pós-venda (30 min)** – Pedidos de ~30 min atrás recebem mensagem de satisfação.
2. **Cliente inativo 7 dias** – Clientes inativos recebem cupom 10% (ex.: VOLTE10).
3. **Cliente recorrente domingo** – Aos domingos após 19h, clientes “domingueiros” que não compraram recebem: “Hoje tem caldo fresquinho 🍲 Quer repetir o pedido?”
4. **Fidelidade** – A cada 5 pedidos o cliente recebe cupom “GRATIS” (1 uso).
5. **Campanhas manuais** – Feitas pelo admin em **Campanhas** (envio em massa).

**Como configurar o cron:**
- **Vercel:** use Vercel Cron Jobs para chamar `GET /api/cron/run` a cada 5–10 minutos com o header de autorização.
- **Servidor próprio:** use `crontab` ou agendador do SO para:
  - `curl -H "Authorization: Bearer SEU_CRON_SECRET" https://seu-dominio.com/api/cron/run`
- Defina a variável de ambiente **CRON_SECRET** no ambiente de produção.

**Arquivos:** `src/cron/automation.ts`, `src/app/api/cron/run/route.ts`.

---

## Cupons

- **Checkout:** o cliente pode informar um código; o sistema valida via `POST /api/coupons/validate` e aplica o desconto no total.
- Cupons podem ser **percentual** ou **valor fixo**, com data de validade e número máximo de usos.
- Admin em **Cupons** para criar e listar.

**Arquivos:** `src/app/api/coupons/`, `src/app/admin/(dashboard)/cupons/`, modelo `Coupon` no Prisma.

---

## Logs de mensagens

- **MessageLog** registra todas as mensagens enviadas (phone, message, sentAt, status, kind, orderId).
- `kind` identifica o tipo: pós-venda, campanha, fidelidade, etc.

---

## Como rodar

### Pré-requisitos
- Node.js 18+
- npm ou yarn

### Instalação e execução

```bash
# Instalar dependências
npm install

# Gerar cliente Prisma, criar banco e popular com dados de exemplo
npm run db:setup

# Subir o servidor de desenvolvimento
npm run dev
```

Acesse:
- **Site:** [http://localhost:3000](http://localhost:3000)
- **Admin:** [http://localhost:3000/admin](http://localhost:3000/admin)

### Credenciais do admin (seed)
- **E-mail:** `admin@restaurante.com`
- **Senha:** `admin123`

**Importante:** Altere a senha em produção e considere usar hash (ex.: bcrypt) no backend.

---

## Scripts npm

| Comando | Descrição |
|--------|-----------|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run start` | Servidor de produção (após `build`) |
| `npm run lint` | Linter |
| `npm run db:generate` | Gera cliente Prisma |
| `npm run db:push` | Aplica schema ao SQLite |
| `npm run db:seed` | Popula banco com dados de exemplo |
| `npm run db:setup` | `db:generate` + `db:push` + `db:seed` |

---

## Configuração

### Número do WhatsApp
No checkout, o link do WhatsApp usa um número fixo. Para alterar, edite a constante `WHATSAPP_NUMBER` em `src/app/checkout/page.tsx` (formato: 5511999999999, com DDI e DDD).

### WhatsApp (envio real)
- Por padrão o envio é **mock** (console + MessageLog).
- Para usar a API real: defina `WHATSAPP_MOCK=false` e implemente a chamada à WhatsApp Cloud API em `src/services/whatsapp.ts`.

### Cron (automações)
- Defina **CRON_SECRET** no ambiente (ex.: produção).
- Agende chamadas a `GET /api/cron/run` com `Authorization: Bearer <CRON_SECRET>` ou `?secret=<CRON_SECRET>`.

### Banco de dados
O SQLite usa o arquivo `prisma/dev.db`. Para trocar de banco (ex.: PostgreSQL em produção), altere o `datasource` em `prisma/schema.prisma` e rode `db:push` (e migrations, se usar).

---

## Estrutura de pastas (resumo)

```
src/
├── app/
│   ├── api/
│   │   ├── auth/          # Login admin
│   │   ├── categories/    # CRUD categorias
│   │   ├── coupons/       # Listar, criar, validar cupom
│   │   ├── cron/run/      # Disparar automações
│   │   ├── customers/     # Listar, atualizar status (CRM)
│   │   ├── metrics/       # Métricas para gráficos
│   │   ├── orders/        # Pedidos
│   │   ├── products/      # CRUD produtos
│   │   ├── upload/        # Upload de imagem
│   │   └── whatsapp/send/ # Enviar mensagem (admin)
│   ├── admin/             # Login + dashboard, produtos, categorias,
│   │                       # clientes, campanhas, métricas, cupons
│   ├── menu/               # Cardápio
│   ├── cart/               # Carrinho
│   ├── checkout/           # Checkout + cupom
│   └── ...
├── components/
├── context/
├── cron/                   # automation.ts (regras das automações)
├── lib/                     # prisma, utils, auth, crm
└── services/                # crm, whatsapp
prisma/
├── schema.prisma           # Category, Product, Order, Customer, Coupon, MessageLog, Admin
├── seed.ts
└── dev.db
```

---

## Como usar campanhas

1. Acesse **Admin → Campanhas**.
2. Escolha o **segmento** (todos, ativos, inativos, VIP, domingueiros).
3. Digite a **mensagem**. Use `{{nome}}` para personalizar com o nome do cliente.
4. Clique em **Enviar para X cliente(s)**. As mensagens são enviadas via serviço WhatsApp (mock ou API real) e registradas em MessageLog.

---

## Como usar clientes (CRM)

1. Acesse **Admin → Clientes**.
2. Use **Buscar** por nome ou telefone e o **filtro por status**.
3. Altere o **status** manualmente na coluna Status (ativo, inativo, VIP, domingueiro) se quiser sobrescrever a sugestão automática.
4. Novos clientes são criados automaticamente ao finalizar pedidos (por telefone).

---

## Licença
MIT
