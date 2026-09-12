# ⌚ Titan Pro - Smartwatch High-Conversion Landing Page

[![Status do Projeto](https://img.shields.io/badge/Status-Produção-success?style=for-the-badge)](https://github.com/bernardoaoliveora/vendas-relogio)
[![Licença](https://img.shields.io/badge/Licença-MIT-blue?style=for-the-badge)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green?style=for-the-badge&logo=node.js)](https://nodejs.org)
[![Acessibilidade](https://img.shields.io/badge/A11y-WCAG%20AA-orange?style=for-the-badge)](https://www.w3.org/WAI/)

Uma Landing Page de vendas e captura de leads de **alta performance e conversão** desenvolvida para o smartwatch premium **Titan Pro**. O projeto combina um design moderno *"Tech-Luxe"*, micro-interações fluidas, arquitetura acessível e um servidor HTTP nativo ultra-leve em Node.js.

---

## 🌟 Principais Funcionalidades

- **Hero Section de Impacto:** Chamada visual direta com destaque de proposta de valor e CTAs com efeito de profundidade (*glow & kinetic pulse*).
- **Prova Social & Avaliações:** Elementos de credibilidade com pontuações reais, avaliações de compradores e selos de garantia.
- **Showcase de Recursos:**
  - 📞 Chamadas Bluetooth 5.3 com microfone HD integrado.
  - ❤️ Monitoramento Cardíaco e de Saúde 24/7.
  - 🏃 Mais de 100 Modos Esportivos com métricas avançadas.
  - 🔋 Bateria de ultra-duração (até 14 dias de autonomia).
- **Sticky CTA Responsivo:** Barra de compra fixa inteligente que surge após a rolagem da primeira dobra.
- **Modal de Checkout & Captura de Leads:** Modal acessível com suporte a navegação por teclado (`Tab`/`Esc`), validações de formulário e integração direta via **Web3Forms**.
- **Performance Extrema:** Zero dependências de frameworks pesados no frontend (Vanilla JS & Modern CSS) garantindo carregamento instantâneo e pontuação máxima no Core Web Vitals.

---

## 🛠️ Tecnologias Utilizadas

- **Frontend:**
  - **HTML5 Semântico:** Estruturação orientada a SEO e Acessibilidade (WCAG 2.1 AA).
  - **CSS3 Moderno:** Design tokens CSS nativos (`variables.css`), keyframes fluidos (`animations.css`) e layout responsivo (`style.css`).
  - **JavaScript Moderno (ES6+):** IntersectionObserver para scroll-spy, manipulação de estado do modal e submissão assíncrona.
  - **Google Fonts & Icons:** Famílias tipográficas *Montserrat* / *Inter* e ícones *Material Symbols*.
- **Backend / Servidor:**
  - **Node.js (Módulos Nativos `http`, `fs`, `path`):** Servidor de arquivos estáticos seguro com prevenção contra *Directory Traversal* e tipagem MIME completa. Zero dependência de pacotes externos no runtime.
- **DevOps & Integrações:**
  - **Web3Forms API:** Coleta de leads e redirecionamento dinâmico para checkout seguro.
  - **Git & GitHub Actions Ready:** Estrutura limpa pronta para CI/CD e deploy contínuo.

---

## 📂 Estrutura de Diretórios

```text
vendas-relogio/
├── assets/
│   ├── css/
│   │   ├── animations.css     # Animações keyframes (pulse, float, glow)
│   │   ├── style.css          # Estilos globais e componentes da página
│   │   └── variables.css      # Design tokens (cores, espaçamentos, tipografia)
│   ├── images/                # Imagens otimizadas do produto e ícones
│   └── js/
│       ├── animations.js      # Gatilhos e efeitos de animação
│       └── main.js            # Lógica principal, modal, sticky CTA e formulário
├── .env.example               # Modelo de variáveis de ambiente
├── .gitignore                 # Filtro de arquivos sensíveis e temporários
├── DESIGN.md                  # Especificação e guia do Design System
├── index.html                 # Estrutura principal da Landing Page
├── package.json               # Configurações do projeto e scripts npm
├── publish-to-github.bat      # Script automatizado para publicação no GitHub
├── README.md                  # Documentação completa do projeto
└── server.js                  # Servidor HTTP local Node.js
```

---

## 🚀 Como Executar Localmente

### Pré-requisitos
- Ter o [Node.js](https://nodejs.org/) instalado (versão 18 ou superior).
- Git instalado na sua máquina.

### Passo a Passo

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/bernardoaoliveora/vendas-relogio.git
   cd vendas-relogio
   ```

2. **Inicie o servidor local:**
   ```bash
   npm start
   ```
   *(Ou execute diretamente com `node server.js`)*

3. **Acesse no seu navegador:**
   ```text
   http://localhost:3000
   ```

---

## 🔒 Segurança e Boas Práticas

- **Proteção no Servidor:** O `server.js` implementa sanitização de caminho contra ataques de *Directory Traversal* (`path.normalize` com remoção de `..`).
- **Gestão de Segredos:** Todas as chaves e arquivos de ambiente sensíveis estão excluídos pelo `.gitignore`.
- **Formulário de Leads:** A chave pública de envio do Web3Forms no `index.html` pode ser personalizada com sua própria chave obtida gratuitamente em [web3forms.com](https://web3forms.com).

---

## 🌐 Publicação e Deploy

### 1. Conexão e Push para o GitHub
Para conectar seu repositório local ao GitHub, execute:

```bash
# Adicionar o repositório remoto oficial
git remote add origin https://github.com/bernardoaoliveora/vendas-relogio.git

# Renomear branch principal para main
git branch -M main

# Enviar os commits
git push -u origin main
```

> **Dica:** Você também pode rodar o arquivo `publish-to-github.bat` com 1 clique no Windows para realizar a conexão e push automaticamente.

### 2. Opções de Hospedagem (Deploy com 1 Clique)
Por ser uma aplicação web otimizada com servidor nativo, este projeto pode ser hospedado gratuitamente em plataformas como:
- **Vercel:** Conecte o repositório no dashboard da Vercel (reconhece `index.html` automaticamente).
- **Netlify:** Arraste a pasta ou conecte seu repositório GitHub.
- **GitHub Pages:** Ative nas configurações do repositório (`Settings -> Pages -> Deploy from branch main`).
- **Render / Railway / Fly.io:** Suporte direto ao script `npm start` com Node.js.

---

## 👤 Autor & Desenvolvimento

Desenvolvido por **Bernardo Oliveira** / **bnwebstudio**  
- **GitHub:** [@bnwebstudio](https://github.com/bnwebstudio) | [@bernardoaoliveora](https://github.com/bernardoaoliveora)
- **Repositório:** [vendas-relogio](https://github.com/bernardoaoliveora/vendas-relogio)

---

## 📄 Licença

Este projeto está sob a licença [MIT](LICENSE) - sinta-se livre para usar, modificar e distribuir.
