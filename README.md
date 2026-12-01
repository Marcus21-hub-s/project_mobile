# 🏫 Sistema de Ensalamento - UNINASSAU

![Mobile App](https://img.shields.io/badge/Plataforma-Mobile-blue?style=for-the-badge)
![Expo](https://img.shields.io/badge/Expo-~58.0-000020?style=for-the-badge&logo=expo)
![TypeScript](https://img.shields.io/badge/TypeScript-~6.0-3178C6?style=for-the-badge&logo=typescript)
![Supabase](https://img.shields.io/badge/Supabase-Backend-3ECF8E?style=for-the-badge&logo=supabase)
![UNINASSAU](https://img.shields.io/badge/Projeto-Acad%C3%Aamico-orange?style=for-the-badge)

## 📌 Sobre o Projeto

O **Sistema de Ensalamento UNINASSAU** é uma aplicação mobile desenvolvida para simplificar e otimizar a rotina acadêmica no campus.

O foco principal do aplicativo é prover aos **professores** uma consulta rápida, centralizada e prática aos seus **horários de aula**, às **salas exatas** onde lecionarão em cada dia, à disponibilidade de **salas livres** e ao canal de **avisos e solicitações**. Dessa forma, reduz-se o tempo de deslocamento e elimina-se a dúvida na localização de turmas e blocos.

### Funcionalidades Principais
- 📅 **Consulta de Horários:** Visualização clara das aulas do docente com informações de disciplina, turma, curso e horário (`ProfessorHome`).
- 📍 **Mapeamento e Busca de Salas Livres:** Consulta rápida de salas disponíveis por filtros e recursos (`ProfessorSalasLivres`).
- 📝 **Gestão de Solicitações:** Interface dedicada ao registro e acompanhamento de pedidos acadêmicos, como troca ou reserva de salas (`ProfessorRequests`).
- 📢 **Mural de Avisos:** Visualização de comunicados institucionais e acadêmicos (`ProfessorAvisos`).
- 🔐 **Autenticação e Recuperação de Senha:** Fluxo completo de login com JWT via Supabase e redefinição de senha por e-mail (`forgot-password`, `email-sent`, `reset-password`, `password-updated`).
- 📡 **Monitoramento de Conectividade & Notificações:** Detecção automática de status offline (`OfflineBanner`) e suporte a notificações locais/push (`NotificationService`).
- 🎓 **Área do Aluno:** Suporte a informações e fluxos direcionados aos estudantes.

---

## 🛠️ Tecnologias Utilizadas

- **Framework Mobile:** React Native (`0.88.1`) & Expo (`~58.0.26`)
- **Linguagem:** TypeScript (`~6.0.3`)
- **Roteamento:** Expo Router (`~58.0.32`) com *Typed Routes* ativado
- **Backend / Banco de Dados:** Supabase (PostgreSQL & Auth JWT via `@supabase/supabase-js`)
- **Compilador & Otimização:** React 19 (`19.3.0`) com *React Compiler* experimental habilitado
- **UI/UX Design:** Figma


---

## 📁 Estrutura do Projeto

```text
project_mobile/
├── api/                        # Serviços de comunicação com Supabase (aulas, salas, avisos, requests, login, authContext)
├── assets/                     # Ícones, splash screen e imagens do aplicativo
├── components/                 # Componentes reutilizáveis (cards, modais, filtros, OfflineBanner, Logo)
│   ├── avisos/                 # Componentes específicos da tela de avisos e solicitações
│   ├── home/                   # Cards de resumo e próxima aula da tela inicial
│   └── salasLivres/            # Filtros, seletores e cards de salas disponíveis
├── data/                       # Entidades tipadas (aula, sala, turma, disciplina, curso, professor, aviso, etc.) e formatação
├── hooks/                      # Hooks customizados (ex.: use-conexao.ts)
├── mocks/                      # Dados mockados para testes locais (avisosMock.ts)
├── services/                   # Serviços nativos (NotificationService.ts)
├── src/
│   └── app/                    # Rotas do Expo Router (login, recuperação de senha, cliente Supabase)
│       └── pages/              # Telas principais da área logada do professor
├── app.json                    # Configurações do Expo (scheme, ícones, plugins e experimentos)
├── package.json                # Dependências e scripts de execução
└── tsconfig.json               # Configurações do TypeScript
```
---

## 📦 Dependências do Projeto

### Core, Dados & Conectividade
- `expo` / `expo-router` / `expo-dev-client`
- `@supabase/supabase-js` *(Integração com banco de dados e autenticação)*
- `@react-native-async-storage/async-storage` *(Persistência local de sessão)*
- `@react-native-community/netinfo` *(Monitoramento de conexão de rede)*
- `expo-constants` / `expo-device` / `expo-linking` / `expo-notifications` / `expo-web-browser`

### Interface, Ícones & Mídia
- `@expo/ui` / `@expo/vector-icons` / `expo-symbols`
- `react-native-svg`
- `expo-font` / `expo-glass-effect` / `expo-image`
- `expo-splash-screen` / `expo-status-bar` / `expo-system-ui`

### React Native, Navegação & Animações
- `react` / `react-dom` / `react-native` / `react-native-web`
- `react-native-gesture-handler`
- `react-native-reanimated`
- `react-native-safe-area-context`
- `react-native-screens`
- `react-native-worklets`

---

## ⚙️ Pré-requisitos e Instalação

### 1. Pré-requisitos
- **Node.js** (versão 18 LTS ou superior) e **npm** instalados.
- Aplicativo **Expo Go** no dispositivo físico (Android/iOS) ou emulador configurado (Android Studio / Xcode).
- Conta e projeto configurados no **Supabase**.

### 2. Clonar o Repositório e Instalar Dependências

```bash
git clone https://github.com/Marcus21-hub-s/project_mobile.git
cd project_mobile
npm install
```

### 3. Configurar Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto (caso ainda não exista) e preencha com as credenciais públicas do seu projeto no Supabase:

```env
EXPO_PUBLIC_SUPABASE_URL=sua_url_do_supabase
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sua_chave_publica_do_supabase
```

> **⚠️ Atenção:** Nunca suba chaves privadas (`service_role`) ou credenciais sensíveis para repositórios públicos. Certifique-se de manter o `.env` listado no `.gitignore`.

---

## ▶️ Como Executar o Projeto

### Iniciar o servidor de desenvolvimento (Expo)

```bash
npm start
```
*(Ou `npx expo start`)*

Após iniciar, escaneie o QR Code com o aplicativo **Expo Go** (Android) ou com a câmera do **iOS**, ou pressione:
- `a` para abrir no emulador Android;
- `i` para abrir no simulador iOS;
- `w` para abrir na versão Web.

### Executar Builds Nativos (Development Build)

Como o projeto inclui o `expo-dev-client` e bibliotecas nativas (`react-native-reanimated`, `netinfo`, `expo-notifications`), caso precise compilar o binário nativo localmente:

```bash
# Android
npm run android

# iOS (macOS)
npm run ios

# Web
npm run web
```

### Verificar Lint / Código

```bash
npm run lint
```

---

## 👥 Equipe e Divisão de Funções

Abaixo estão os integrantes do grupo e suas respectivas áreas de atuação na construção da plataforma:

| Função / Equipe | Integrante(s) | Atribuições |
| :--- | :--- | :--- |
| **Gerente Front Mobile** | • Marcus Vinícius *(Dev)* | Liderança do desenvolvimento front-end mobile e arquitetura do app. |
| **No-Code** | • Gabriel Andrade<br>• Kaio Mariano | Prototipagem, automação e apoio na estruturação de fluxos. |
| **Dev - Área Alunos** | • Welson Dias<br>• Mayara Rayanne<br>• Vinícius Aragão | Desenvolvimento das telas, fluxos e funcionalidades focadas no aluno. |
| **Dev - Área Professores** | • João M.<br>• Gabriel Rodrigues<br>• Micaías Alexandre | Implementação das regras de negócio e interfaces focadas nos docentes. |
| **Design (UX/UI)** | • Guilherme Alves<br>• Matheus Barcelar<br>• Irlania Felix | Criação dos protótipos de baixa/alta fidelidade e guia de estilo visual. |

---

## 📄 Licença

Este projeto é de caráter estritamente acadêmico, desenvolvido para a faculdade **UNINASSAU**, e está distribuído sob os termos descritos no arquivo `LICENSE` deste repositório.
