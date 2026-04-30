# Testes E2E com Playwright + CI/CD e IA

![Pipeline 1 - Testes Manuais](https://github.com/lucaskrispim/testes_engenharia_de_software/actions/workflows/ci-manual.yml/badge.svg)
![Pipeline 2 - Testes com IA](https://github.com/lucaskrispim/testes_engenharia_de_software/actions/workflows/ci-ai.yml/badge.svg)

> **Atividade acadêmica** — Demonstração de testes automatizados com Playwright/TypeScript, duas pipelines CI/CD no GitHub Actions e uso de seletores otimizados por IA.

---

## Sobre o projeto

| Item | Detalhe |
|---|---|
| **Aplicação testada** | [SauceDemo](https://www.saucedemo.com) |
| **Ferramenta** | [Playwright](https://playwright.dev) + TypeScript |
| **CI/CD** | GitHub Actions — 2 pipelines separadas |
| **Artefatos** | Relatório HTML + traces retidos por **7 dias** |

---

## Estrutura de arquivos

```
.
├── .github/
│   └── workflows/
│       ├── ci-manual.yml         # Pipeline 1: testes manuais
│       └── ci-ai.yml             # Pipeline 2: testes com IA
├── e2e/
│   ├── pages/
│   │   └── LoginPage.ts          # Page Object (padrão POM)
│   ├── manual.spec.ts            # Testes manuais (seletores tradicionais)
│   └── ai_assisted.spec.ts       # Testes otimizados por IA
├── .env.example                  # Variáveis de ambiente (modelo)
├── .gitignore
├── playwright.config.ts
├── package.json
└── README.md
```

---

## Instalação e execução local

### Pré-requisitos

- Node.js 20+
- npm 9+

### Passos

```bash
# 1. Clone o repositório
git clone https://github.com/lucaskrispim/testes_engenharia_de_software.git
cd SEU_REPOSITORIO

# 2. Copie o arquivo de variáveis de ambiente
cp .env.example .env

# 3. Instale as dependências (usa o package-lock.json para reprodutibilidade)
npm ci

# 4. Instale os browsers do Playwright
npx playwright install --with-deps chromium

# 5. Execute todos os testes
npm test

# 6. Execute apenas os testes manuais
npm run test:manual

# 7. Execute apenas os testes assistidos por IA
npm run test:ai

# 8. Abra o relatório HTML após a execução
npm run report
```

---

## Casos de teste

### `e2e/manual.spec.ts` — Abordagem tradicional

| # | Cenário | Seletores usados |
|---|---|---|
| 1 | Login com sucesso (`standard_user`) | `#user-name`, `#password`, `#login-button` |
| 2 | Adicionar produto ao carrinho e verificar badge | `.inventory_item button`, `.shopping_cart_badge` |

### `e2e/ai_assisted.spec.ts` — Abordagem com IA

| # | Cenário | Seletores usados |
|---|---|---|
| 1 | Login com sucesso (`standard_user`) | `getByPlaceholder`, `getByRole('button')` |
| 2 | Adicionar produto ao carrinho e verificar badge | `getByRole('button')`, `getByTestId` |

#### Por que os seletores com IA são superiores?

```
Hierarquia de resiliência (maior → menor):
  getByRole        → semântica ARIA, sobrevive a refatorações visuais
  getByPlaceholder → vinculado ao significado do campo, não ao id
  getByTestId      → contrato explícito com a equipe de dev
  locator('#id')   → frágil: quebra se o dev renomear o atributo
```

Ferramentas de IA como GitHub Copilot e Testing Library adotam essa mesma hierarquia ao sugerir seletores, priorizando acessibilidade e estabilidade a longo prazo.

---

## Pipelines CI/CD

### Gatilhos

Ambas as pipelines disparam em:
- **Push** para qualquer branch que **não** seja `main`/`master`
- **Pull Request** com destino a `main`/`master`

### Fluxo de execução

```
checkout → setup Node 20 (cache npm) → npm ci → install browsers → run tests → status PASSED/FAILED → upload artifacts
```

### Comportamento em falha

Se qualquer teste falhar, a job é marcada como **FAILED** e a pipeline inteira é interrompida. Os artefatos (relatório HTML e traces) são publicados mesmo em caso de falha, com retenção de **7 dias**.

---

## Como configurar os badges

Substitua `SEU_USUARIO` e `SEU_REPOSITORIO` no topo deste arquivo pelo seu usuário e nome do repositório no GitHub:

```markdown
![Pipeline 1 - Testes Manuais](https://github.com/lucaskrispim/testes_engenharia_de_software/actions/workflows/ci-manual.yml/badge.svg)
![Pipeline 2 - Testes com IA](https://github.com/lucaskrispim/testes_engenharia_de_software/actions/workflows/ci-ai.yml/badge.svg)
```
