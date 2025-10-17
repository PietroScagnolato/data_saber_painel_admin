# Estrutura do Código

## 📁 Organização de Pastas

```
src/
├── components/          # Componentes React reutilizáveis
│   ├── charts/         # Componentes de gráficos ECharts
│   │   ├── CompaniesGrowthChart.tsx
│   │   └── UsageChart.tsx
│   ├── layout/         # Componentes de layout
│   │   ├── AppLayout.tsx       # Layout principal
│   │   ├── Header.tsx          # Cabeçalho (busca, dark mode)
│   │   └── Sidebar.tsx         # Menu lateral
│   ├── shared/         # Componentes compartilhados
│   │   ├── MetricCard.tsx      # Card de métrica
│   │   └── StatusPills.tsx     # Badges de status
│   └── ui/            # Componentes base do shadcn/ui
│       ├── alert.tsx
│       ├── badge.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── dialog.tsx
│       ├── input.tsx
│       ├── select.tsx
│       └── table.tsx
│
├── lib/               # Utilitários e helpers
│   ├── format.ts     # Funções de formatação (moeda, data)
│   └── utils.ts      # Utilitário cn() para classNames
│
├── pages/            # Páginas da aplicação
│   ├── company-tabs/ # Tabs da página de detalhes da empresa
│   │   ├── GeneralTab.tsx      # Aba Geral
│   │   ├── MembersTab.tsx      # Aba Usuários
│   │   ├── DevicesTab.tsx      # Aba Dispositivos
│   │   ├── LimitsPlanTab.tsx   # Aba Limites e Plano
│   │   └── LogsTab.tsx         # Aba Logs
│   ├── Audit.tsx              # Página de Audit Logs global
│   ├── Companies.tsx          # Listagem de empresas
│   ├── CompanyBilling.tsx     # Cobrança da empresa
│   ├── CompanyDetail.tsx      # Detalhes da empresa (360º)
│   ├── Dashboard.tsx          # Dashboard principal
│   ├── Login.tsx              # Página de login
│   ├── Settings.tsx           # Configurações
│   └── Users.tsx              # Usuários globais
│
├── services/         # Serviços e APIs
│   └── mockApi.ts   # Mock API (substitua por API real)
│
├── store/           # Gerenciamento de estado (Zustand)
│   └── ui.ts       # Store de UI (tema, sidebar)
│
├── types/          # Definições TypeScript
│   └── domain.ts  # Types do domínio (Company, Member, etc)
│
├── App.tsx        # Componente raiz com rotas
├── main.tsx       # Entry point
└── index.css      # Estilos globais (Tailwind)
```

## 🎯 Convenções de Código

### Nomenclatura

- **Componentes**: PascalCase (`MetricCard.tsx`)
- **Funções/Variáveis**: camelCase (`getCompany`, `userData`)
- **Constantes**: UPPER_SNAKE_CASE (`API_BASE_URL`)
- **Types/Interfaces**: PascalCase (`Company`, `Member`)

### Estrutura de Componentes

```tsx
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

// 1. Types
interface Props {
  companyId: string;
}

// 2. Component
export default function MyComponent({ companyId }: Props) {
  // 3. Hooks
  const [state, setState] = useState();
  const { data } = useQuery({...});

  // 4. Functions
  const handleClick = () => {...};

  // 5. Render
  return <div>...</div>;
}
```

### React Query

Todas as queries seguem o padrão:

```tsx
const { data, isLoading, error } = useQuery({
  queryKey: ["resourceName", id],  // Chave única
  queryFn: () => apiFunction(id),  // Função que retorna Promise
});
```

Mutations:

```tsx
const mutation = useMutation({
  mutationFn: (data) => updateFunction(data),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["resourceName"] });
    toast.success("Sucesso!");
  },
});
```

### Zustand Store

```tsx
// Definir store
export const useMyStore = create<State>((set) => ({
  value: initialValue,
  setValue: (newValue) => set({ value: newValue }),
}));

// Usar no componente
const { value, setValue } = useMyStore();
```

## 🔄 Fluxo de Dados

```
User Action
    ↓
Component Handler
    ↓
React Query Mutation (ou Query)
    ↓
Mock API Function
    ↓
[Aqui seria sua API real]
    ↓
Data returned
    ↓
React Query cache updated
    ↓
Component re-renders
    ↓
Toast notification (se aplicável)
```

## 🎨 Estilização

### Tailwind CSS

Use classes utilitárias do Tailwind:

```tsx
<div className="flex items-center justify-between p-4 rounded-lg bg-card">
  <span className="text-sm font-medium">Label</span>
</div>
```

### Variáveis CSS (Tema)

O tema usa variáveis CSS definidas em `index.css`:

```css
:root {
  --primary: 221.2 83.2% 53.3%;
  --background: 0 0% 100%;
  /* ... */
}

.dark {
  --primary: 217.2 91.2% 59.8%;
  --background: 222.2 84% 4.9%;
  /* ... */
}
```

Use via Tailwind:

```tsx
<div className="bg-background text-foreground border-border">
```

### Componente cn()

Para combinar classes condicionalmente:

```tsx
import { cn } from "@/lib/utils";

<div className={cn(
  "base-classes",
  isActive && "active-classes",
  className  // Props externas
)} />
```

## 📊 Componentes ECharts

### Padrão de Uso

```tsx
const chartRef = useRef<HTMLDivElement>(null);
const chartInstance = useRef<echarts.ECharts | null>(null);

useEffect(() => {
  if (!chartRef.current) return;

  chartInstance.current = echarts.init(chartRef.current);
  chartInstance.current.setOption({ /* config */ });

  const handleResize = () => chartInstance.current?.resize();
  window.addEventListener("resize", handleResize);

  return () => {
    window.removeEventListener("resize", handleResize);
    chartInstance.current?.dispose();
  };
}, [data]);

return <div ref={chartRef} className="w-full h-[300px]" />;
```

## 🔐 Autenticação (Mock)

Atualmente usa localStorage:

```typescript
// Login
localStorage.setItem("auth-token", "demo-authenticated");

// Verificar
const isAuthenticated = () => {
  return localStorage.getItem("auth-token") === "demo-authenticated";
};

// Logout
localStorage.removeItem("auth-token");
```

**Para produção**: substitua por JWT, cookies httpOnly, ou OAuth.

## 🧪 Boas Práticas

### 1. Sempre tipar props
```tsx
// ❌ Ruim
function Button({ onClick, label }) {

// ✅ Bom
interface ButtonProps {
  onClick: () => void;
  label: string;
}
function Button({ onClick, label }: ButtonProps) {
```

### 2. Extrair lógica complexa
```tsx
// ❌ Ruim - tudo no componente
function Page() {
  const [data, setData] = useState();
  useEffect(() => {
    fetch().then(setData);
  }, []);
  // ... 200 linhas ...
}

// ✅ Bom - use custom hooks
function useFetchData() {
  return useQuery({ ... });
}

function Page() {
  const { data } = useFetchData();
  // ... lógica de apresentação ...
}
```

### 3. Componente pequenos e focados
```tsx
// ❌ Ruim - componente gigante
function CompanyPage() {
  // 500 linhas misturando tudo
}

// ✅ Bom - dividir em subcomponentes
function CompanyPage() {
  return (
    <>
      <CompanyHeader />
      <CompanyMetrics />
      <CompanyTabs />
    </>
  );
}
```

### 4. Invalidar queries após mutations
```tsx
const mutation = useMutation({
  mutationFn: updateCompany,
  onSuccess: () => {
    // Recarregar dados
    queryClient.invalidateQueries({ queryKey: ["company", id] });
    queryClient.invalidateQueries({ queryKey: ["companies"] });
  },
});
```

## 📱 Responsividade

Use breakpoints do Tailwind:

```tsx
<div className="
  grid 
  grid-cols-1        /* Mobile */
  md:grid-cols-2     /* Tablet */
  lg:grid-cols-4     /* Desktop */
  gap-4
">
```

Breakpoints padrão:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

## 🚀 Performance

### 1. Lazy Loading (futuro)
```tsx
const Dashboard = lazy(() => import("./pages/Dashboard"));
```

### 2. React Query Cache
```tsx
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,  // 5 minutos
      cacheTime: 10 * 60 * 1000, // 10 minutos
    },
  },
});
```

### 3. Memo (se necessário)
```tsx
const MemoizedComponent = memo(ExpensiveComponent);
```

## 🔍 Debug

### React Query Devtools (adicionar)
```tsx
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

<QueryClientProvider client={queryClient}>
  <App />
  <ReactQueryDevtools initialIsOpen={false} />
</QueryClientProvider>
```

### Console logs estratégicos
```tsx
useEffect(() => {
  console.log('Component mounted', { props });
}, []);

useEffect(() => {
  console.log('Data changed', data);
}, [data]);
```

## 📚 Recursos

- [React Query Docs](https://tanstack.com/query/latest)
- [Zustand Docs](https://docs.pmnd.rs/zustand/getting-started/introduction)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com/)
- [ECharts](https://echarts.apache.org/en/index.html)
