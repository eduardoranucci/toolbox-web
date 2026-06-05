# Template Next.js

> Template base para projetos públicos com Next.js App Router, Tailwind CSS v4, shadcn/ui e qualidade de código garantida por ESLint, Prettier e Husky.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-5-FF6B35)
![React Query](https://img.shields.io/badge/React_Query-5-FF4154?logo=reactquery&logoColor=white)
![React Hook Form](https://img.shields.io/badge/React_Hook_Form-7-EC5990?logo=reacthookform&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-4-3E67B1)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-latest-000000?logo=shadcnui&logoColor=white)

---

## Sumário

1. [Descrição](#descrição)
2. [Tecnologias](#tecnologias)
3. [Pré-requisitos](#pré-requisitos)
4. [Instalação](#instalação)
5. [Variáveis de Ambiente](#variáveis-de-ambiente)
6. [Estrutura do Projeto](#estrutura-do-projeto)
7. [Padrão Arquitetural](#padrão-arquitetural)
8. [Gerenciamento de Estado](#gerenciamento-de-estado)
9. [Roteamento](#roteamento)
10. [Formulários e Validação](#formulários-e-validação)
11. [Componentes de UI](#componentes-de-ui)
12. [Qualidade de Código](#qualidade-de-código)
13. [Scripts Disponíveis](#scripts-disponíveis)
14. [Adicionando Novas Páginas](#adicionando-novas-páginas)

---

## Descrição

Template opinativo para projetos públicos com Next.js. Traz uma estrutura de pastas bem definida, componentes de UI prontos com shadcn/ui, sidebar responsiva com toggle de tema, cliente HTTP genérico e ferramentas de qualidade de código já configuradas.

**Não inclui** sistema de autenticação — ideal para projetos públicos, landing pages, dashboards públicos ou como base para qualquer aplicação que não exija login.

---

## Tecnologias

| Tecnologia | Versão | Finalidade |
|---|---|---|
| [Next.js](https://nextjs.org/) | 16 | Framework React com App Router e SSR/SSG |
| [React](https://react.dev/) | 19 | Biblioteca de UI |
| [TypeScript](https://www.typescriptlang.org/) | 5.9 | Tipagem estática |
| [Tailwind CSS](https://tailwindcss.com/) | 4 | Estilização via utility classes |
| [shadcn/ui](https://ui.shadcn.com/) | latest | Componentes de UI acessíveis e customizáveis |
| [next-themes](https://github.com/pacocoursey/next-themes) | 0.4 | Gerenciamento de tema claro/escuro |
| [Zustand](https://zustand-demo.pmnd.rs/) | 5 | Estado global leve (sidebar) |
| [TanStack Query](https://tanstack.com/query) | 5 | Gerenciamento de estado de servidor e cache |
| [TanStack Table](https://tanstack.com/table) | 8 | Tabelas headless |
| [React Hook Form](https://react-hook-form.com/) | 7 | Formulários performáticos |
| [Zod](https://zod.dev/) | 4 | Validação de schemas |
| [Sonner](https://sonner.emilkowal.ski/) | 2 | Notificações toast |
| [Lucide React](https://lucide.dev/) | latest | Ícones |

---

## Pré-requisitos

- **Node.js** >= 18.17.0
- **npm** >= 9

---

## Instalação

```bash
# Clone o repositório
git clone <url-do-repositorio> meu-projeto
cd meu-projeto

# Instale as dependências
npm install

# Copie o arquivo de variáveis de ambiente
cp .env.example .env.local

# Inicie o servidor de desenvolvimento
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

---

## Variáveis de Ambiente

Copie o `.env.example` para `.env.local` e preencha as variáveis:

```env
NEXT_PUBLIC_BACKEND_URL=http://localhost:3000
```

| Variável | Descrição | Obrigatório |
|---|---|---|
| `NEXT_PUBLIC_BACKEND_URL` | URL base da API backend | Sim |

> **Atenção:** Variáveis prefixadas com `NEXT_PUBLIC_` são expostas no bundle do cliente. Nunca coloque segredos nelas.

---

## Estrutura do Projeto

```
src/
├── app/                        # App Router do Next.js
│   ├── globals.css             # CSS global (Tailwind + tokens shadcn)
│   ├── layout.tsx              # Root layout (Server Component)
│   ├── page.tsx                # Página inicial / Dashboard
│   └── providers.tsx           # Client Component com QueryClient + ThemeProvider
│
├── components/
│   ├── layout/                 # Componentes estruturais da aplicação
│   │   ├── app-footer.tsx      # Rodapé
│   │   ├── app-layout.tsx      # Layout principal com sidebar
│   │   ├── app-sidebar.tsx     # Sidebar com navegação
│   │   ├── nav-main.tsx        # Itens de navegação
│   │   ├── nav-user.tsx        # Botão de configurações (tema toggle)
│   │   └── theme-provider.tsx  # Re-export do next-themes
│   └── ui/                     # Componentes shadcn/ui
│
├── config/
│   ├── constants.ts            # Constantes globais (API_CONFIG, ROUTES, STORAGE_KEYS)
│   └── env.ts                  # Variáveis de ambiente tipadas
│
├── hooks/
│   └── ui/                     # Hooks de interface
│       ├── use-mobile.ts       # Detecta viewport mobile
│       └── use-table-state.ts  # Estado de tabelas (filtros, paginação, ordenação)
│
├── lib/
│   ├── api-client.ts           # Cliente HTTP genérico (GET, POST, PUT, PATCH, DELETE)
│   ├── formatters.ts           # Funções de formatação de dados
│   └── utils.ts                # Utilitários gerais (cn, etc.)
│
├── services/                   # Camada de acesso à API (adicione seus services aqui)
│
├── stores/
│   └── ui-store.ts             # Estado global da sidebar (Zustand)
│
└── types/
    └── table.ts                # Tipos genéricos de tabela
```

---

## Padrão Arquitetural

O projeto segue uma separação clara de camadas:

```
Página (app/)
    ↓
Componentes (components/)
    ↓
Hooks de domínio (hooks/)
    ↓
Services (services/)
    ↓
API Client (lib/api-client.ts)
    ↓
Backend
```

### Regras

- **`app/`** — Apenas páginas e layouts. Sem lógica de negócio.
- **`components/`** — Componentes de apresentação. Recebem dados via props.
- **`hooks/`** — Lógica de negócio e estado local. Usam services para chamadas de API.
- **`services/`** — Funções que encapsulam chamadas HTTP usando o `apiClient`.
- **`stores/`** — Estado global leve (apenas quando necessário).

### Server vs Client Components

No App Router, todos os componentes são **Server Components** por padrão. Marque com `'use client'` apenas quando o componente usa:
- Hooks de estado (`useState`, `useEffect`, Zustand)
- Hooks de navegação (`useRouter`, `usePathname`)
- APIs do browser (`window`, `document`)
- Bibliotecas de UI interativas

---

## Gerenciamento de Estado

### Estado do servidor — TanStack Query

Para dados vindos da API, use `useQuery` e `useMutation` do TanStack Query. O `QueryClient` já está configurado em `providers.tsx`.

```tsx
// Em um hook de domínio
import { useQuery } from '@tanstack/react-query';
import { meuService } from '@/services/meu-service';

export function useMeusDados() {
  return useQuery({
    queryKey: ['meus-dados'],
    queryFn: meuService.listar,
  });
}
```

### Estado global — Zustand

Zustand é usado apenas para estado de UI global. O único store ativo é o `ui-store` (estado da sidebar).

Para adicionar um novo store:

```ts
// src/stores/meu-store.ts
import { create } from 'zustand';

interface MeuStore {
  valor: string;
  setValor: (v: string) => void;
}

export const useMeuStore = create<MeuStore>()((set) => ({
  valor: '',
  setValor: (valor) => set({ valor }),
}));
```

---

## Roteamento

O projeto usa o **App Router** do Next.js com file-system routing. Cada arquivo `page.tsx` dentro de `src/app/` vira uma rota automaticamente.

### Adicionando rotas

```
src/app/
├── page.tsx           → /
├── sobre/
│   └── page.tsx       → /sobre
└── blog/
    ├── page.tsx       → /blog
    └── [slug]/
        └── page.tsx   → /blog/:slug
```

### Navegação programática

Use o hook `useRouter` do `next/navigation` em Client Components:

```tsx
'use client';
import { useRouter } from 'next/navigation';

export function MeuComponente() {
  const router = useRouter();
  return <button onClick={() => router.push('/sobre')}>Sobre</button>;
}
```

Para links declarativos, use o componente `Link` do Next.js:

```tsx
import Link from 'next/link';

<Link href="/sobre">Sobre</Link>
```

---

## Formulários e Validação

O template inclui React Hook Form + Zod já instalados.

```tsx
'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  nome: z.string().min(1, 'Nome obrigatório'),
  email: z.string().email('E-mail inválido'),
});

type FormData = z.infer<typeof schema>;

export function MeuFormulario() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => console.warn(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('nome')} />
      {errors.nome && <span>{errors.nome.message}</span>}
      <button type="submit">Enviar</button>
    </form>
  );
}
```

---

## Componentes de UI

Todos os componentes de UI estão em `src/components/ui/` e são gerados/gerenciados pelo [shadcn/ui](https://ui.shadcn.com/).

### Componentes disponíveis

| Componente | Descrição |
|---|---|
| `alert-dialog` | Diálogos de confirmação |
| `avatar` | Avatar com fallback de iniciais |
| `badge` | Badges de status |
| `breadcrumb` | Navegação estrutural |
| `button` | Botão com variantes |
| `card` | Container de conteúdo |
| `checkbox` | Checkbox acessível |
| `collapsible` | Conteúdo expansível |
| `data-filters` | Filtros de tabela |
| `dialog` | Modal acessível |
| `dropdown-menu` | Menu suspenso |
| `input` | Campo de texto |
| `label` | Label acessível |
| `native-select` | Select nativo estilizado |
| `pagination` | Paginação |
| `separator` | Divisor visual |
| `sheet` | Painel lateral (drawer) |
| `sidebar` | Sidebar colapsável |
| `skeleton` | Loading skeleton |
| `sonner` | Notificações toast |
| `sortable-head` | Cabeçalho de tabela ordenável |
| `table` | Tabela base |
| `tabs` | Abas |
| `textarea` | Campo de texto multilinha |
| `tooltip` | Tooltip acessível |

### Adicionando novos componentes

```bash
npx shadcn add <componente>
```

---

## Qualidade de Código

### ESLint

```bash
npm run lint        # verifica
npm run lint:fix    # corrige automaticamente
```

### Prettier

```bash
npm run format          # formata todos os arquivos
npm run format:check    # verifica formatação sem alterar
```

### Husky + lint-staged

Ao fazer um commit, o Husky executa automaticamente:
- **ESLint + Prettier** em arquivos `.ts` e `.tsx` staged
- **Prettier** em arquivos `.css` e `.json` staged

O commit é bloqueado caso haja erros de lint.

---

## Scripts Disponíveis

| Script | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento (Turbopack) |
| `npm run build` | Gera o build de produção |
| `npm run start` | Inicia o servidor de produção |
| `npm run lint` | Executa ESLint + next lint |
| `npm run lint:fix` | Corrige erros de lint automaticamente |
| `npm run format` | Formata o código com Prettier |
| `npm run format:check` | Verifica formatação sem alterar arquivos |

---

## Adicionando Novas Páginas

### 1. Crie a página

```tsx
// src/app/minha-pagina/page.tsx
import { AppLayout } from '@/components/layout/app-layout';

export default function MinhaPagina() {
  return (
    <AppLayout>
      <h1>Minha Página</h1>
    </AppLayout>
  );
}
```

### 2. Adicione ao menu da sidebar

```tsx
// src/components/layout/app-sidebar.tsx
import { Home, Star } from 'lucide-react';

const navItems = [
  { title: 'Dashboard', url: '/', icon: Home, isActive: true },
  { title: 'Minha Página', url: '/minha-pagina', icon: Star, isActive: true },
];
```

### 3. (Opcional) Adicione a rota em constants.ts

```ts
// src/config/constants.ts
export const ROUTES = {
  HOME: '/',
  MINHA_PAGINA: '/minha-pagina',
} as const;
```

### 4. (Opcional) Adicione o service

```ts
// src/services/meu-service.ts
import { apiClient } from '@/lib/api-client';

export const meuService = {
  listar: () => apiClient.get<MinhaEntidade[]>('/minha-rota'),
  buscar: (id: number) => apiClient.get<MinhaEntidade>(`/minha-rota/${id}`),
};
```
