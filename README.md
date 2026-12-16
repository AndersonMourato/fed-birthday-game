<div align="center">

# 🎂🎄 Birthday Game 🎄🎂

**Um game show de perguntas e respostas para comemorar os 25 anos mais especiais do Natal!**

![Angular](https://img.shields.io/badge/Angular-20-dd0031?logo=angular) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript) ![SCSS](https://img.shields.io/badge/SCSS-cc6699?logo=sass&logoColor=white) ![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages-222?logo=github)

> 🤖 **Este projeto foi desenvolvido 100% com auxílio de Inteligência Artificial, a partir de instruções e requisitos definidos pelo idealizador.**

🔗 **Jogue agora:** https://andersonmourato.github.io/fed-birthday-game/

</div>

## 🎯 Objetivo
Presente interativo no estilo *Show do Milhão*, feito para rodar direto no navegador de uma Smart TV: sem instalação, login, backend ou APIs externas.

## ✨ Funcionalidades
- 🎬 Tela de boas-vindas, perguntas com imagem, saldo animado e progresso.
- ✅ Acertos somam o valor configurado; ❌ erros nunca reduzem o saldo.
- 🔀 Perguntas e alternativas embaralhadas (configurável), sem letras A/B/C/D.
- 💾 Rodada salva em `sessionStorage` (sobrevive ao F5; sem voltar nem reresponder).
- 🎁 Escolha de prêmio (dinheiro ou presente) com regra `surpriseEnabled` e revelação animada.
- 📺 Controle remoto: ↑ ↓ ← → navegam, Enter seleciona, Voltar/Backspace/Esc bloqueados.
- 🌟 Animações em CSS puro, com suporte a `prefers-reduced-motion`.
- 🔊 Efeitos sonoros e música de fundo animada, sintetizados (Web Audio, sem arquivos): início, navegação, acerto, erro, celebração e abertura do presente. Tecla `M` silencia; `game.soundEnabled: false` desativa tudo e `game.musicEnabled: false` desativa só a música.

## 🧰 Tecnologias
Angular 20 (standalone + signals), TypeScript, HTML5, SCSS. Zero bibliotecas de UI/animação.

## 📁 Estrutura
```text
src/
  app/
    core/        regras (game-rules), estado (GameService), config, formatação
    models/      tipos TypeScript
    components/  telas e efeitos (welcome, question, prize-choice, reveal...)
  assets/
    config/game-config.json
    images/{background,decorations,questions,prizes}/
.github/workflows/deploy.yml
```

## ▶️ Executar localmente
```bash
npm install
npm start        # http://localhost:4200
npm test         # testes unitários
npm run build    # build de produção
```

## 🛠️ Personalizar (`src/assets/config/game-config.json`)
| Campo | Descrição |
|---|---|
| `game.birthdayPerson`, `age`, `welcomeMessage`, `congratsMessage` | Textos da aniversariante |
| `game.questionReward` | Valor por pergunta (R$) |
| `game.shuffleQuestions` / `shuffleAnswers` | Embaralhamento |
| `prize.surpriseEnabled` | `true`: o resultado final é sempre o presente surpresa. `false`: respeita a escolha |
| `prize.surpriseTitle`, `surpriseMessage`, `giftDescription`, `giftImage` | Conteúdo do presente |
| `prize.moneyMessage` | Mensagem do prêmio em dinheiro |

### ❓ Perguntas
Cada item de `questions` precisa de `id` único, `question`, `image` e **ao menos 2 alternativas com exatamente 1 `correct: true`** (o ideal são 4).

### 🖼️ Imagens
Coloque os arquivos em `src/assets/images/questions/` e aponte o caminho em `image` (ex.: `assets/images/questions/foto.jpg`). Use sempre caminhos relativos e locais. Se a imagem faltar, aparece um fallback visual.

## 🚀 Deploy no GitHub Pages
1. Envie o código para a branch `main`.
2. Em **Settings → Pages**, escolha **Source: GitHub Actions**.
3. O workflow `.github/workflows/deploy.yml` roda os testes, compila com o `base-href` do repositório e publica automaticamente.
4. Acesse https://andersonmourato.github.io/fed-birthday-game/ após a conclusão do workflow.

Se a página retornar 404, confirme em **Settings → Pages** que **Source** está definido como **GitHub Actions** e verifique se a execução de **Deploy to GitHub Pages** terminou com sucesso.

Não há roteador: a aplicação é uma página única, então funciona em subdiretório sem configuração de fallback.

---
<div align="center">Feito com ❤️ (e IA) para um aniversário inesquecível 🎁</div>
