# Painel Admin SaaS Multi-empresa

Painel administrativo completo para gerenciar múltiplas empresas (multi-tenant) em um sistema SaaS.

## 🚀 Stack Tecnológica

- **React 18** + **TypeScript**
- **Vite** - Build tool e dev server
- **React Router** - Roteamento
- **Tailwind CSS** - Estilização
- **shadcn/ui** - Componentes UI acessíveis
- **ECharts** - Gráficos interativos
- **React Query** - Gerenciamento de estado assíncrono
- **Zustand** - State management leve
- **React Hot Toast** - Notificações

## 📦 Instalação

```bash
npm install
```

## 🔧 Desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

## 🔑 Login Demo

Para acessar o painel, use o botão **"Demo Login"** na tela de login.

## 📋 Funcionalidades

### Dashboard Global
- ✅ Métricas gerais (empresas ativas, usuários, dispositivos, pagamentos)
- ✅ Gráfico de crescimento de empresas
- ✅ Timeline de logs recentes

### Gestão de Empresas
- ✅ Listagem com busca, filtros e paginação
- ✅ Criação de novas empresas
- ✅ Visão 360º com abas (Geral, Usuários, Dispositivos, Limites, Logs)
- ✅ Banner de alerta para empresas inadimplentes

### Mock API

Todos os dados são mockados. Para integrar com API real, substitua as funções em `src/services/mockApi.ts`.

## 🚀 Build para Produção

```bash
npm run build
```

---

**Desenvolvido com ❤️**

## ESLint Configuration (Opcional)

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
