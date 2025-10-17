# 🚀 Deploy e Produção

Guia para preparar e fazer deploy do Painel Admin em produção.

## 📦 Build de Produção

### 1. Build Local

```bash
npm run build
```

Isso gera os arquivos otimizados na pasta `dist/`.

### 2. Preview do Build

```bash
npm run preview
```

Serve o build localmente para testar antes do deploy.

## 🌐 Opções de Deploy

### Vercel (Recomendado)

1. **Instalar Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Deploy para Produção**
   ```bash
   vercel --prod
   ```

**Configuração automática**: Vercel detecta Vite automaticamente.

### Netlify

1. **Via CLI**
   ```bash
   npm i -g netlify-cli
   netlify deploy --prod --dir=dist
   ```

2. **Via Interface Web**
   - Conecte seu repositório GitHub
   - Build command: `npm run build`
   - Publish directory: `dist`

### GitHub Pages

1. **Instalar gh-pages**
   ```bash
   npm i -D gh-pages
   ```

2. **Adicionar no package.json**
   ```json
   {
     "scripts": {
       "deploy": "npm run build && gh-pages -d dist"
     },
     "homepage": "https://seu-usuario.github.io/seu-repo"
   }
   ```

3. **Configurar vite.config.ts**
   ```typescript
   export default defineConfig({
     base: '/seu-repo/',  // Nome do repositório
     // ...
   });
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

### Docker

1. **Criar Dockerfile**
   ```dockerfile
   FROM node:20-alpine AS build
   WORKDIR /app
   COPY package*.json ./
   RUN npm ci
   COPY . .
   RUN npm run build

   FROM nginx:alpine
   COPY --from=build /app/dist /usr/share/nginx/html
   COPY nginx.conf /etc/nginx/nginx.conf
   EXPOSE 80
   CMD ["nginx", "-g", "daemon off;"]
   ```

2. **Criar nginx.conf**
   ```nginx
   events {
     worker_connections 1024;
   }

   http {
     include mime.types;
     default_type application/octet-stream;

     server {
       listen 80;
       server_name _;
       root /usr/share/nginx/html;
       index index.html;

       location / {
         try_files $uri $uri/ /index.html;
       }
     }
   }
   ```

3. **Build e Run**
   ```bash
   docker build -t painel-admin .
   docker run -p 8080:80 painel-admin
   ```

### Servidor VPS (Ubuntu/Debian)

1. **Build local e enviar**
   ```bash
   npm run build
   scp -r dist/ user@seu-servidor:/var/www/painel-admin
   ```

2. **Configurar Nginx**
   ```nginx
   server {
     listen 80;
     server_name seu-dominio.com;
     root /var/www/painel-admin;
     index index.html;

     location / {
       try_files $uri $uri/ /index.html;
     }
   }
   ```

3. **SSL (Certbot)**
   ```bash
   sudo certbot --nginx -d seu-dominio.com
   ```

## 🔐 Variáveis de Ambiente

### 1. Criar arquivos de ambiente

**.env.local** (desenvolvimento):
```env
VITE_API_URL=http://localhost:3000/api
```

**.env.production** (produção):
```env
VITE_API_URL=https://api.suaempresa.com
```

### 2. Usar em Vercel/Netlify

Na interface web, adicione as variáveis:
- `VITE_API_URL`
- Outras variáveis necessárias

## ⚡ Otimizações de Performance

### 1. Code Splitting

Já implementado pelo Vite automaticamente.

### 2. Lazy Loading (adicionar)

```tsx
import { lazy, Suspense } from 'react';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const Companies = lazy(() => import('./pages/Companies'));

function App() {
  return (
    <Suspense fallback={<div>Carregando...</div>}>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/companies" element={<Companies />} />
      </Routes>
    </Suspense>
  );
}
```

### 3. Compressão

Nginx com gzip:
```nginx
gzip on;
gzip_types text/plain text/css application/json application/javascript;
gzip_min_length 1000;
```

### 4. Cache Headers

```nginx
location ~* \.(js|css|png|jpg|jpeg|gif|svg|ico|woff|woff2)$ {
  expires 1y;
  add_header Cache-Control "public, immutable";
}
```

## 📊 Analytics (Opcional)

### Google Analytics

```bash
npm install react-ga4
```

```tsx
import ReactGA from 'react-ga4';

ReactGA.initialize('G-XXXXXXXXXX');

function App() {
  useEffect(() => {
    ReactGA.send({ hitType: "pageview", page: window.location.pathname });
  }, []);
}
```

## 🔍 Monitoramento

### Sentry (Erro Tracking)

```bash
npm install @sentry/react
```

```tsx
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "https://xxx@xxx.ingest.sentry.io/xxx",
  integrations: [
    Sentry.browserTracingIntegration(),
    Sentry.replayIntegration(),
  ],
  tracesSampleRate: 1.0,
});
```

## ✅ Checklist Pré-Deploy

- [ ] Remover console.logs desnecessários
- [ ] Testar build local (`npm run build && npm run preview`)
- [ ] Verificar variáveis de ambiente
- [ ] Testar todas as rotas
- [ ] Verificar responsividade
- [ ] Testar dark mode
- [ ] Verificar performance (Lighthouse)
- [ ] Configurar CORS na API
- [ ] Configurar SSL/HTTPS
- [ ] Testar autenticação
- [ ] Adicionar favicon personalizado
- [ ] Atualizar meta tags (SEO)

## 🔄 CI/CD (GitHub Actions)

Criar `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: '20'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build
        run: npm run build
        env:
          VITE_API_URL: ${{ secrets.VITE_API_URL }}
          
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

## 📱 PWA (Opcional)

Para transformar em Progressive Web App:

```bash
npm i -D vite-plugin-pwa
```

```typescript
// vite.config.ts
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Painel Admin',
        short_name: 'Admin',
        description: 'Painel Admin SaaS',
        theme_color: '#3b82f6',
        icons: [
          {
            src: 'icon-192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'icon-512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ]
});
```

## 🌍 Domínio Personalizado

### Vercel
1. Vá em Settings > Domains
2. Adicione seu domínio
3. Configure DNS:
   ```
   Type: A
   Name: @
   Value: 76.76.21.21
   ```

### Netlify
1. Vá em Domain Settings
2. Add custom domain
3. Configure DNS conforme instruções

## 📈 Performance Monitoring

Use ferramentas para monitorar:
- **Lighthouse** (Chrome DevTools)
- **WebPageTest**
- **GTmetrix**

Métricas importantes:
- FCP (First Contentful Paint) < 1.8s
- LCP (Largest Contentful Paint) < 2.5s
- TTI (Time to Interactive) < 3.8s
- CLS (Cumulative Layout Shift) < 0.1

## 🔒 Segurança

### Headers de Segurança (Nginx)

```nginx
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "no-referrer-when-downgrade" always;
add_header Content-Security-Policy "default-src 'self' https:; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';" always;
```

### Dependências

Mantenha atualizadas:
```bash
npm audit
npm update
```

## 📞 Suporte

Em caso de problemas:
1. Verifique os logs do build
2. Teste localmente com `npm run preview`
3. Verifique variáveis de ambiente
4. Consulte documentação da plataforma de deploy

---

**Boa sorte com o deploy! 🚀**
