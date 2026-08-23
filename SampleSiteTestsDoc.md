# Documentação de Testes do Projeto SampleSite

Este ficheiro explica tudo o que foi necessário para configurar testes automatizados na solução React + TypeScript, incluindo dependências, ficheiros de configuração e comandos úteis para aprender e reutilizar no futuro.

---

## 1. Objetivo

O objetivo foi criar uma suíte de testes para validar:

- a navegação entre páginas
- o comportamento do formulário
- a validação de entrada numérica
- a qualidade do código e a proteção contra regressões futuras

A solução usa:

- React
- TypeScript
- Vite
- Vitest
- React Testing Library
- jsdom

---

## 2. O que foi instalado

Para suportar testes no projeto, foi necessário instalar as seguintes dependências de desenvolvimento:

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

Também foram confirmadas as dependências principais do projeto:

```bash
npm install react@18.3.1 react-dom@18.3.1 react-router-dom@6.28.0
```

### Descrição das dependências

- vitest
  - framework de testes para JavaScript/TypeScript
  - permite executar testes em ambiente rápido e moderno

- @testing-library/react
  - biblioteca para testar componentes React como utilizador real
  - usa DOM renderizado e queries acessíveis

- @testing-library/jest-dom
  - adiciona matchers extras como `toBeInTheDocument()` e `toHaveValue()`

- @testing-library/user-event
  - simula interações reais do utilizador, como clique e escrita

- jsdom
  - ambiente em memória para simular o browser durante os testes

---

## 3. Ficheiros de configuração criados/alterados

### 3.1 package.json

Este ficheiro foi atualizado com scripts para executar testes.

Exemplo:

```json
{
  "name": "sample-site",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.28.0"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^6.6.3",
    "@testing-library/react": "^16.0.1",
    "@testing-library/user-event": "^14.5.2",
    "@types/react": "^18.3.12",
    "@types/react-dom": "^18.3.1",
    "@vitejs/plugin-react": "^4.3.2",
    "jsdom": "^25.0.1",
    "typescript": "^5.5.4",
    "vite": "^5.4.10",
    "vitest": "^2.1.8"
  }
}
```

### Objetivo do script `test`

```bash
npm test
```

Executa todos os testes da solução em modo de execução final (run once).

### Objetivo do script `test:watch`

```bash
npm run test:watch
```

Executa os testes em modo watch, útil quando se está a desenvolver e queres que o ambiente rode automaticamente quando houver alterações.

---

### 3.2 vite.config.ts

Foi necessário configurar a integração do Vitest com o Vite.

Exemplo:

```ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: '0.0.0.0'
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.ts',
    css: true
  }
});
```

### O que cada configuração faz

- `environment: 'jsdom'`
  - simula um browser em memória para os testes

- `globals: true`
  - permite usar `describe`, `it`, `expect` sem importar estes elementos em cada ficheiro

- `setupFiles: './src/test/setup.ts'`
  - executa configurações globais antes dos testes

- `css: true`
  - permite que ficheiros CSS sejam processados nos testes se forem importados

---

### 3.3 tsconfig.app.json

Foi necessário incluir tipos do Vitest para evitar erros de TypeScript em ficheiros de teste.

Exemplo relevante:

```json
"compilerOptions": {
  "types": ["vitest/globals"]
}
```

Isto permite que o TypeScript reconheça funções como:

- `describe`
- `it`
- `test`
- `expect`

---

### 3.4 src/test/setup.ts

Ficheiro de setup global para testes.

```ts
import '@testing-library/jest-dom/vitest';
```

Este import adiciona matchers úteis como:

- `toBeInTheDocument()`
- `toHaveValue()`
- `toHaveTextContent()`

---

## 4. Ficheiro de testes criado

Foi criado o ficheiro:

```text
src/App.test.tsx
```

Este teste valida:

1. renderização da página inicial
2. navegação para a página do formulário
3. navegação de volta para a página inicial
4. validação de valor vazio
5. validação de valor inválido
6. validação de valor válido

Exemplo do conteúdo:

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

describe('App routing', () => {
  it('renders the home page and navigates to the form page', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: /hello page/i })).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /go to form page/i }));

    expect(screen.getByRole('heading', { name: /form page/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/enter a number/i)).toBeInTheDocument();
  });
});
```

---

## 5. Tipos de comandos usados e objetivo

### 5.1 Instalar dependências

```bash
npm install
```

Objetivo:
- instalar as dependências definidas no `package.json`
- preparar o projeto para correr localmente e executar testes

---

### 5.2 Instalar dependências de desenvolvimento

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

Objetivo:
- instalar ferramentas necessárias para testar a aplicação

---

### 5.3 Executar testes uma vez

```bash
npm test
```

Objetivo:
- correr todos os testes da solução
- validar comportamento atual
- servir como verificação de regressão

---

### 5.4 Executar testes em modo watch

```bash
npm run test:watch
```

Objetivo:
- manter os testes a correr enquanto editas código
- perceber rapidamente se alguma alteração quebrou comportamento

---

### 5.5 Executar apenas um ficheiro de teste

```bash
npx vitest run src/App.test.tsx
```

Objetivo:
- testar um ficheiro específico
- mais rápido para depuração local

---

### 5.6 Executar o app em desenvolvimento

```bash
npm run dev
```

Objetivo:
- arrancar a aplicação no browser para testar visualmente

---

### 5.7 Build da aplicação

```bash
npm run build
```

Objetivo:
- compilar a aplicação para produção
- verificar que o código TypeScript e o Vite funcionam corretamente

---

## 6. Porquê estes testes são importantes

Os testes ajudam a garantir que:

- as páginas continuam a existir
- os links continuam a funcionar
- a validação continua correta
- alterações futuras não quebram comportamento existente
- o código fica mais robusto e mais fácil de manter

Em projetos reais, esta prática aumenta qualidade e reduz regressões.

---

## 7. Resumo rápido

Para a solução atual, o setup necessário foi:

- instalar React + router
- instalar Vitest + Testing Library + jsdom
- configurar o Vite para testes
- ativar types do Vitest no TypeScript
- criar setup global para jest-dom
- criar testes para router e validação
- executar `npm test` para validar

---

## 8. Comandos principais a recordar

```bash
npm install
npm test
npm run test:watch
npx vitest run src/App.test.tsx
npm run build
npm run dev
```

---

## 9. Conclusão

Este processo é essencial para aprender como um projeto React + TypeScript se prepara para testes automatizados. A partir daqui, o mesmo padrão pode ser reaproveitado em projetos maiores, com mais componentes, páginas e regras de negócio.

O mais importante é perceber que:

- o código é testado como o utilizador usaria a interface
- a validação de regras de negócio fica protegida
- o projeto torna-se mais confiável em futuras alterações
