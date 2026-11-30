# 🏫 Sistema de Ensalamento - UNINASSAU

![Mobile App](https://img.shields.io/badge/Plataforma-Mobile-blue?style=for-the-badge)
![UNINASSAU](https://img.shields.io/badge/Projeto-Acad%C3%Aamico-orange?style=for-the-badge)

## 📌 Sobre o Projeto

O **Sistema de Ensalamento UNINASSAU** é uma aplicação mobile desenvolvida para simplificar e otimizar a rotina de professores e alunos no campus. 

O foco principal do aplicativo é prover aos **professores** uma consulta rápida e prática aos seus **horários de aula** e às **salas exatas** onde lecionarão em cada dia. Dessa forma, reduz-se o tempo de deslocamento e elimina-se a dúvida na localização de turmas e blocos.

### Key Features (Funcionalidades Principais)
- 📅 **Consulta de Horários:** Visualização clara das grades de aulas por dia/turno.
- 📍 **Mapeamento de Salas:** Localização rápida da sala e bloco designados para cada aula.
- 👨‍🏫 **Visão do Docente:** Painel focado na produtividade e rotina do professor.
- 🎓 **Área do Aluno:** Suporte a informações e fluxos direcionados aos estudantes.

---

## 🚀 Funcionalidades Implementadas / Atualizações

- 🧭 **Navbar Inferior (v1):** Introdução da primeira versão da barra de navegação inferior para agilizar a troca entre as telas principais do aplicativo.
- 📝 **Tela de Solicitações:** Interface dedicada ao registro e acompanhamento de pedidos (como troca ou reserva de salas).
- 🗄️ **Integração com Banco de Dados:** Consulta de dados em tempo real utilizando uma base provisória no **Supabase**.
- 🔐 **Autenticação Segura:** Controle de acesso e gerenciamento de sessão implementados com **JWT** via **Supabase**.
- 📆 **Ajuste na Navegação:** Remoção da visualização/navegação semanal para adequar o fluxo estritamente ao modelo de requisitos definido.

---

## 👥 Equipe e Divisão de Funções

Abaixo estão os integrantes do grupo e suas respectivas áreas de atuação na construção da plataforma:

| Função / Equipe | Integrante(s) | Atribuições |
| :--- | :--- | :--- |
| **Gerente Front Mobile** | • Marcus Vinícius *(Dev)* | Liderança do desenvolvimento front-end mobile e arquitetura do app. |
| **No-Code** | • Gabriel Andrade<br>• Kaio Mariano | Prototipagem, automação e desenvolvimento via ferramentas No-Code. |
| **Dev Alunos** | • Welson Dias<br>• Mayara Rayanne<br>• Micaías Alexandre<br>• Vinícius Aragão | Desenvolvimento das telas, fluxos e funcionalidades focadas no aluno. |
| **Dev Professor** | • João M.<br>• Gabriel Rodrigues | Implementação das regras de negócio e interfaces focadas nos docentes. |
| **Design (UX/UI)** | • Guilherme Alves<br>• Matheus Barcelar<br>• Irlania Felix | Criação dos protótipos de baixa/alta fidelidade e guia de estilo visual. |

---

## 🛠️ Tecnologias Utilizadas

- **Framework Mobile:** React Native / Expo
- **Backend / Banco de Dados:** Supabase (PostgreSQL & Auth JWT)
- **Ferramentas No-Code:** *(Adicione aqui)*
- **UI/UX Design:** Figma

---

## 📦 Dependências do Projeto

### Core & Ecossistema Expo
- `expo`
- `expo-router`
- `expo-constants`
- `expo-device`
- `expo-linking`
- `expo-notifications`
- `expo-web-browser`

### Interface, Estilização & Mídia
- `@expo/ui`
- `expo-font`
- `expo-glass-effect`
- `expo-image`
- `expo-splash-screen`
- `expo-status-bar`
- `expo-symbols`
- `expo-system-ui`

### React Native, Navegação & Animações
- `react`
- `react-dom`
- `react-native`
- `react-native-web`
- `react-native-gesture-handler`
- `react-native-reanimated`
- `react-native-safe-area-context`
- `react-native-screens`
- `react-native-worklets`

---

## 🖥️Como rodar o projeto:
1. Vá no Vs code e abra o terminal, digite "git clone (link do repositório)".
2. No terminal, digite o comando "npm install", ele vai instalar todas as dependências do projeto.
3. Depois que o processo acabar, digite o comando "npx expo start", este comando é o que vai fazer o projeto rodar na sua máquina.


## 📄 Licença

Este projeto é de caráter estritamente acadêmico desenvolvido para a faculdade **UNINASSAU**.
