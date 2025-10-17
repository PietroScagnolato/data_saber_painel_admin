# Guia de Integração com API Real

Este documento explica como substituir os mocks por chamadas reais à sua API.

## Estrutura Atual

Atualmente, todas as operações de dados estão em `src/services/mockApi.ts`. Cada função simula uma chamada à API com um delay e retorna dados mockados.

## Passo a Passo para Integração

### 1. Criar um Cliente HTTP

Crie um arquivo `src/services/api.ts`:

```typescript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

async function apiRequest<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const token = localStorage.getItem('auth-token');
  
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`);
  }

  return response.json();
}

export default apiRequest;
```

### 2. Substituir Funções Mock

No arquivo `mockApi.ts`, substitua cada função. Exemplo:

#### Antes (Mock):
```typescript
export async function listCompanies(params: ListCompaniesParams) {
  await delay();
  let filtered = [...COMPANIES];
  // ... lógica de filtro ...
  return { data: filtered, total: filtered.length };
}
```

#### Depois (API Real):
```typescript
import apiRequest from './api';

export async function listCompanies(params: ListCompaniesParams) {
  const query = new URLSearchParams();
  if (params.search) query.append('search', params.search);
  if (params.status) query.append('status', params.status);
  if (params.planId) query.append('planId', params.planId);
  if (params.page) query.append('page', params.page.toString());
  if (params.limit) query.append('limit', params.limit.toString());

  return apiRequest<{ data: Company[]; total: number }>(
    `/companies?${query.toString()}`
  );
}
```

### 3. Mapeamento de Endpoints

Aqui está um guia de mapeamento sugerido:

| Função Mock | Método HTTP | Endpoint Sugerido |
|------------|------------|------------------|
| `listCompanies` | GET | `/companies` |
| `getCompany` | GET | `/companies/:id` |
| `createCompany` | POST | `/companies` |
| `updateCompany` | PATCH | `/companies/:id` |
| `toggleCompanyActive` | PATCH | `/companies/:id/toggle-active` |
| `listPlans` | GET | `/plans` |
| `getCompanySummary` | GET | `/companies/:id/summary` |
| `getCompanyLimits` | GET | `/companies/:id/limits` |
| `updatePlanAndLimits` | PATCH | `/companies/:id/limits` |
| `listMembers` | GET | `/companies/:id/members` |
| `addMember` | POST | `/companies/:id/members` |
| `updateMemberRole` | PATCH | `/companies/:id/members/:userId` |
| `removeMember` | DELETE | `/companies/:id/members/:userId` |
| `listDevices` | GET | `/companies/:id/devices` |
| `addDevice` | POST | `/companies/:id/devices` |
| `listAuditLogs` | GET | `/audit-logs` |
| `getSubscription` | GET | `/companies/:id/subscription` |
| `updateSubscriptionStatus` | PATCH | `/companies/:id/subscription` |
| `listPayments` | GET | `/companies/:id/payments` |
| `markPaymentPaid` | PATCH | `/payments/:id/mark-paid` |
| `getGlobalStats` | GET | `/stats/global` |
| `getCompaniesGrowth` | GET | `/stats/companies-growth` |
| `getCompanyUsageHistory` | GET | `/companies/:id/usage-history` |

### 4. Tratamento de Erros

Adicione tratamento de erros adequado:

```typescript
import { toast } from 'react-hot-toast';

export async function listCompanies(params: ListCompaniesParams) {
  try {
    return await apiRequest<{ data: Company[]; total: number }>(
      `/companies?${new URLSearchParams(params as any).toString()}`
    );
  } catch (error) {
    console.error('Erro ao buscar empresas:', error);
    toast.error('Erro ao carregar empresas');
    throw error;
  }
}
```

### 5. Autenticação

Substitua o mock de autenticação em `src/pages/Login.tsx`:

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  try {
    const response = await apiRequest<{ token: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    
    localStorage.setItem('auth-token', response.token);
    navigate('/');
  } catch (error) {
    toast.error('Credenciais inválidas');
  }
};
```

### 6. Variáveis de Ambiente

Crie um arquivo `.env`:

```env
VITE_API_URL=https://sua-api.com/api
```

E `.env.local` para desenvolvimento:

```env
VITE_API_URL=http://localhost:3000/api
```

### 7. Interceptores (Opcional)

Para adicionar lógica global (refresh token, logging, etc):

```typescript
// src/services/api.ts
class ApiClient {
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const token = localStorage.getItem('auth-token');
    
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options?.headers,
      },
    });

    // Refresh token logic
    if (response.status === 401) {
      // Tentar refresh token
      const newToken = await this.refreshToken();
      if (newToken) {
        localStorage.setItem('auth-token', newToken);
        // Retry request
        return this.request(endpoint, options);
      } else {
        // Redirect to login
        window.location.href = '/login';
        throw new Error('Unauthorized');
      }
    }

    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`);
    }

    return response.json();
  }

  private async refreshToken(): Promise<string | null> {
    // Implementar lógica de refresh token
    return null;
  }
}

export const apiClient = new ApiClient(
  import.meta.env.VITE_API_URL || 'http://localhost:3000/api'
);
```

## Checklist de Integração

- [ ] Criar cliente HTTP (`api.ts`)
- [ ] Adicionar variáveis de ambiente
- [ ] Substituir autenticação mock
- [ ] Substituir funções de empresas
- [ ] Substituir funções de usuários
- [ ] Substituir funções de dispositivos
- [ ] Substituir funções de pagamentos
- [ ] Substituir funções de logs
- [ ] Adicionar tratamento de erros
- [ ] Testar todas as funcionalidades
- [ ] Adicionar loading states adequados
- [ ] Implementar retry logic se necessário

## Dicas

1. **Faça gradualmente**: comece substituindo uma funcionalidade por vez
2. **Use feature flags**: mantenha mocks e API lado a lado durante a transição
3. **Teste bem**: cada endpoint deve ser testado antes de ir para produção
4. **Cache estratégico**: use `staleTime` e `cacheTime` do React Query
5. **Otimistic updates**: implemente onde faz sentido (ex: toggle ativo/inativo)

## Suporte

Em caso de dúvidas, revise:
- Documentação do React Query: https://tanstack.com/query/latest
- Documentação do Fetch API: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API
