# Atividade 04-05 — Arquitetura de Componentes

Refatoração de um componente monolítico (`ProductPage`) seguindo os padrões da Aula 14:
**Container / Presentational + Custom Hook + Organização por Feature**.

## Como rodar

```bash
npm install
npm run dev
```

Abrir http://localhost:5173. O endpoint `/api/products` é mockado dentro do `vite.config.ts`.

## Estrutura

```
src/
├── ProductPage.tsx                       # versão original (monolítica) - referência
├── App.tsx
├── main.tsx
└── features/
    └── products/
        ├── components/
        │   ├── ProductPage.tsx           # Container - orquestra estado e UI
        │   └── ProductList.tsx           # Presentational - apenas exibe
        ├── hooks/
        │   └── useProducts.ts            # Custom Hook - busca + filtro
        ├── services/
        │   └── productService.ts         # Camada de acesso ao backend
        └── types.ts                      # Contrato Product
```

## Mapeamento dos 5 passos do slide 14

### 1. Identificar responsabilidades do monolito

O `ProductPage.tsx` original misturava três responsabilidades:

| Responsabilidade | Onde estava |
|---|---|
| Acesso ao backend (`fetch`) | dentro do `useEffect` |
| Estado e regra de filtro (`p.active`) | misturado com `setProducts` |
| Renderização da UI | JSX inline no mesmo arquivo |

### 2. Separar Container / Presentational

- [features/products/components/ProductPage.tsx](src/features/products/components/ProductPage.tsx) — **Container**: consome o hook, decide loading/erro/sucesso e delega a UI.
- [features/products/components/ProductList.tsx](src/features/products/components/ProductList.tsx) — **Presentational**: recebe `products` via props e apenas renderiza. Não importa serviço, hook ou faz fetch.

### 3. Extrair Custom Hook

- [features/products/hooks/useProducts.ts](src/features/products/hooks/useProducts.ts) — encapsula busca, filtro de ativos, controle de `loading` e `error`. Retorna `{ products, loading, error }`. Reutilizável em qualquer Container.

### 4. Organizar por Feature

Tudo relacionado a produtos vive em `src/features/products/` (componentes, hook, service, tipos). O que muda junto, fica junto — alinhado ao princípio de *colocation*.

### 5. Validar o resultado

Critério de sucesso do slide: **`ProductList.jsx` não importa `fetchProducts`, `useProducts` nem qualquer serviço diretamente.**

Conferindo [ProductList.tsx](src/features/products/components/ProductList.tsx):

```ts
import type { Product } from '../types';
```

Único import — apenas o tipo. Nenhum serviço, nenhum hook de dados. Critério atendido.

## Princípios aplicados (Aula 14)

- **Single Responsibility**: cada arquivo tem uma responsabilidade.
- **Separation of Concerns**: UI separada de busca de dados e regra de negócio.
- **Composição**: Container compõe `useProducts` + `ProductList` sem herança.
- **Open/Closed**: `ProductList` aceita qualquer `Product[]`, podendo ser reutilizado em outras telas sem modificação.
