# Sistema de Gestão Pessoal — Frontend

Frontend do Sistema de Gestão Pessoal, desenvolvido com React 19, TypeScript e Vite.
O objetivo é organizar finanças, metas e tarefas em um só lugar.

> ⚠️ **Status do projeto:** em desenvolvimento. Hoje o frontend integra de verdade
> apenas a autenticação (login/cadastro) com o back-end. O dashboard exibe
> **dados de demonstração** (valores fictícios, com selo visível na tela) até o
> back-end expor os endpoints de finanças, metas e tarefas.

## 🚀 Tecnologias Utilizadas

- **React 19.1** — Biblioteca para construção de interfaces
- **TypeScript 5.8** — Superset do JavaScript com tipagem estática
- **Vite 7** — Build tool e dev server
- **Styled Components 6** — CSS-in-JS para estilização

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── Input/           # Input customizado com animações
│   ├── Button/          # Botão com variantes e estilos
│   └── Card/            # Cards para exibir informações
├── sections/            # Seções principais da aplicação
│   ├── Auth/            # Seção de autenticação (login/cadastro)
│   └── Dashboard/       # Página principal (resumo com dados de demonstração)
├── services/            # Cliente HTTP da API (src/services/api.ts)
├── styles/              # Estilos globais e tema
└── types/               # Tipos TypeScript
```

## 🎯 Funcionalidades

### ✅ Implementadas
- **Login/Cadastro**: autenticação real contra a API (`POST /auth/login`,
  `POST /auth/register`), com sessão restaurada via `GET /auth/me` e token JWT
  salvo em `localStorage`
- **Validação de formulários**: campos obrigatórios, senha mínima de 6
  caracteres e confirmação de senha, com erros exibidos na tela
- **Dashboard**: visão geral com resumo financeiro e ações rápidas
- **Design responsivo**: adaptável para desktop e mobile
- **Tema personalizado**: cores e estilos consistentes

### ❌ Não implementadas
- **Módulo Financeiro**: controle de receitas e despesas (sem endpoint no back-end)
- **Módulo de Metas**: definição e acompanhamento de objetivos
- **Módulo de Tarefas**: lista de afazeres e produtividade
- **Gráficos e Relatórios**: visualização de dados financeiros
- **Notificações**: sistema de alertas e lembretes

Os valores financeiros exibidos no dashboard hoje são **dados de demonstração**
e os botões de ação rápida estão desabilitados com o rótulo "(em breve)".

## 🔌 Back-end / API

O frontend consome o back-end [`GestaoPessoal-backend`](https://github.com/lh5818181/GestaoPessoal-backend).
A URL base é configurável pela variável de ambiente `VITE_API_URL`
(padrão: `http://localhost:5000`).

Endpoints consumidos:

| Método | Rota | Descrição |
| ------ | ---- | --------- |
| `GET` | `/health` | Verifica se o back-end está no ar |
| `POST` | `/auth/register` | Cria a conta (`{ name, email, password }`, senha ≥ 6 caracteres) |
| `POST` | `/auth/login` | Autentica (`{ email, password }`) e retorna `{ token, user }` |
| `GET` | `/auth/me` | Retorna o usuário da sessão (`Authorization: Bearer <token>`) |

O back-end expõe **apenas autenticação** no momento. Não existem rotas de
finanças, metas ou tarefas — por isso o dashboard usa dados de demonstração.

## 🛠️ Como Executar

### Pré-requisitos
- Node.js 18+
- npm ou yarn
- Back-end rodando (para login/cadastro funcionarem) — veja o repositório
  `GestaoPessoal-backend`

### Instalação
```bash
# Clone o repositório
git clone https://github.com/lh5818181/Gest-oPessoal-Frontend.git

# Entre na pasta do projeto
cd Gest-oPessoal-Frontend

# Configure a URL da API
cp .env.example .env
# Edite o .env se o back-end não estiver em http://localhost:5000

# Instale as dependências
npm install

# Execute o projeto em modo de desenvolvimento
npm run dev

# Acesse no navegador
http://localhost:5173
```

### Scripts Disponíveis
```bash
npm run dev          # Executa em modo desenvolvimento
npm run build        # Gera build de produção
npm run preview      # Visualiza build de produção
npm run lint         # Executa linting do código
```

## 🎨 Design System

### Cores Principais
- **Primary**: #0ef (Cyan)
- **Secondary**: #081b29 (Dark Blue)
- **Background**: Linear gradient (#0f2027 → #203a43 → #2c5364)
- **Text**: #ffffff (White)
- **Success**: #4caf50 (Green)
- **Error**: #f44336 (Red)

### Componentes
- **Input**: Campo de entrada com animações e validação
- **Button**: Botão com variantes (primary, secondary, outline)
- **Card**: Container para exibir informações organizadas

## 📱 Responsividade

O projeto foi desenvolvido com foco em responsividade:
- **Mobile First**: Design otimizado para dispositivos móveis
- **Breakpoints**: 768px (mobile), 1024px (tablet), 1200px (desktop)
- **Flexbox/Grid**: Layout flexível e adaptável

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Desenvolvedor

**Luis Henrique Vieira de Oliveira**
- Email: lh5818181@gmail.com
- GitHub: [@lh5818181](https://github.com/lh5818181)
- LinkedIn: [Luis Henrique](https://www.linkedin.com/in/luis-henrique-fullstack/)

---

**Nota**: Este é um projeto em desenvolvimento. Novas funcionalidades serão adicionadas gradualmente.
