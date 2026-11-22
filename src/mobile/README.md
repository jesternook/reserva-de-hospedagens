# 📱 Módulo Mobile (Aplicação Móvel React Native / Expo)

Este diretório contém a aplicação móvel desenvolvida para o **Sistema de Reserva de Hospedagens**, voltada para hóspedes e proprietários/anfitriões de acomodações.

A solução foi projetada de acordo com as diretrizes da **Etapa 4**, integrando recursos de hardware (câmera, galeria de fotos e armazenamento local `AsyncStorage`) com arquitetura distribuída resiliente (*offline-first*).

---

## 🛠️ Tecnologias e Arquitetura

- **Framework**: React Native com Expo
- **Linguagem**: JavaScript (ESM) / React 19
- **Estilização e Tema**: Tokens do Design System oficial (`src/constants/theme.js` alinhado ao `DESIGN.md`)
- **Comunicação de Rede**: Axios com interceptor de autenticação JWT Bearer
- **Hardware Integrado**:
  - **Câmera e Galeria (`cameraService.js`)**: Captura e seleção de fotos das acomodações
  - **Persistência Local (`storage.js`)**: Armazenamento em cache com `AsyncStorage` / fallback seguro para operação sem conectividade
- **Testes Automatizados**: Jest (preset `jest-expo`) e React Native Testing Library

---

## 📂 Estrutura de Diretórios

```
src/mobile/
├── app.json                     # Configuração do Expo / App nativo
├── package.json                 # Dependências e scripts de execução/teste
├── babel.config.js              # Configuração de transpilação (Expo/Hermes)
├── index.js                     # Registro do componente raiz no Expo
├── App.jsx                      # Ponto de entrada do aplicativo móvel
├── src/
│   ├── constants/
│   │   └── theme.js             # Tokens de cores, tipografia, bordas e sombras
│   ├── services/
│   │   ├── api.js               # Cliente HTTP com interceptor JWT e base URL
│   │   ├── storage.js           # Camada unificada de armazenamento local (AsyncStorage)
│   │   ├── cameraService.js     # Integração com câmera e galeria do smartphone
│   │   └── gestaoHospedagemService.js # Serviço distribuído com resiliência offline-first
│   ├── components/
│   │   ├── HospedagemCard.jsx   # Card da acomodação com status e ações rápidas
│   │   ├── PhotoUploader.jsx    # Componente touch para captura/upload de fotos
│   │   ├── GerenciarBloqueioModal.jsx # Modal de bloqueio de datas na agenda
│   │   └── ConfirmarExclusaoModal.jsx # Diálogo de confirmação de exclusão lógica
│   ├── screens/
│   │   ├── MinhasHospedagensScreen.jsx # Painel de hospedagens do anfitrião com FAB (+)
│   │   └── HospedagemFormScreen.jsx    # Formulário de cadastro e edição
│   ├── navigation/
│   │   └── AppNavigator.jsx     # Navegação por Bottom Tabs e rotas Stack
│   └── __tests__/               # Suíte de testes automatizados mobile
```

---

## 🚀 Como Executar a Aplicação Localmente

### 1. Pré-requisitos
- [Node.js](https://nodejs.org/) v20 ou superior instalado
- [Expo Go](https://expo.dev/go) instalado no smartphone Android/iOS (ou emulador Android Studio / Xcode Simulator)

### 2. Instalação das Dependências
Na pasta `src/mobile/`:
```bash
npm install
```

### 3. Execução do Servidor de Desenvolvimento
```bash
npm start
```
Após inicializar o Metro Bundler, aponte a câmera do celular com o app **Expo Go** para o QR Code gerado no terminal.

Para rodar em navegadores ou emuladores específicos:
```bash
npm run android   # Inicia no emulador Android
npm run ios       # Inicia no simulador iOS
npm run web       # Inicia no navegador desktop
```

---

## 🧪 Como Rodar a Suíte de Testes Móveis

Para validar a integridade dos serviços de rede, armazenamento offline e renderização de componentes móveis:
```bash
npm test
```
Para relatório de cobertura:
```bash
npm run test:coverage
```
