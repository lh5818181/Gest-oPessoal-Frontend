# Sistema de Gestão Pessoal - Frontend

Este é o frontend do Sistema de Gestão Pessoal, desenvolvido com React, TypeScript e Vite.

## 🚀 Tecnologias Utilizadas

- **React 18** - Biblioteca para construção de interfaces
- **TypeScript** - Superset do JavaScript com tipagem estática
- **Vite** - Build tool e dev server ultra-rápido
- **Styled Components** - CSS-in-JS para estilização
- **CSS3** - Estilos e animações

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── Input/           # Input customizado com animações
│   ├── Button/          # Botão com variantes e estilos
│   ├── Card/            # Cards para exibir informações
│   ├── Modal/           # Modal para formulários
│   ├── Layout/          # Layout principal da aplicação
│   └── Chart/           # Componentes de gráficos
├── sections/            # Seções principais da aplicação
│   ├── Auth/            # Seção de autenticação (login/cadastro)
│   ├── Dashboard/       # Página principal
│   ├── Finance/         # Módulo financeiro
│   ├── Goals/           # Módulo de metas
│   └── Tasks/           # Módulo de tarefas
├── styles/              # Estilos globais e tema
├── types/               # Tipos TypeScript
├── utils/               # Utilitários e helpers
├── hooks/               # Custom hooks
└── services/            # Serviços de API
```

## 🎯 Funcionalidades

### ✅ Implementadas
- **Tela de Login/Cadastro**: Interface moderna com transições suaves
- **Validação de Formulários**: Validação básica de campos
- **Design Responsivo**: Adaptável para desktop e mobile
- **Tema Personalizado**: Cores e estilos consistentes

### 🚧 Em Desenvolvimento
- **Dashboard Principal**: Visão geral das finanças e tarefas
- **Módulo Financeiro**: Controle de receitas e despesas
- **Módulo de Metas**: Definição e acompanhamento de objetivos
- **Módulo de Tarefas**: Lista de afazeres e produtividade
- **Gráficos e Relatórios**: Visualização de dados financeiros
- **Notificações**: Sistema de alertas e lembretes

## 🛠️ Como Executar

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn

### Instalação
```bash
# Clone o repositório
git clone <url-do-repositorio>

# Entre na pasta do projeto
cd gestao-pessoal-frontend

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
- **Modal**: Janelas modais para formulários e confirmações

## 📱 Responsividade

O projeto foi desenvolvido com foco em responsividade:
- **Mobile First**: Design otimizado para dispositivos móveis
- **Breakpoints**: 768px (mobile), 1024px (tablet), 1200px (desktop)
- **Flexbox/Grid**: Layout flexível e adaptável

## 🔧 Configurações

### Vite
- Hot Module Replacement (HMR)
- TypeScript support
- CSS preprocessing
- Build optimization

### TypeScript
- Strict mode habilitado
- Tipos personalizados para componentes
- Interfaces para dados da aplicação

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Desenvolvedor

**Luis Henrique Vieira de Oliveira**
- Email: lh5818181@gmail.com
- GitHub: [@devhenriquejs](https://github.com/devhenriquejs)
- LinkedIn: [Luis Henrique](https://www.linkedin.com/in/luis-henrique-76245231a/)

---

**Nota**: Este é um projeto em desenvolvimento. Novas funcionalidades serão adicionadas gradualmente.

