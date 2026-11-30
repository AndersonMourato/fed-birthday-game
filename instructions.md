# Projeto: Birthday Game 🎂🎄

## 1. Objetivo

Desenvolver uma aplicação web interativa no formato de game show de perguntas e respostas, inspirada em programas como *Show do Milhão* e *Buzz*, para proporcionar uma experiência divertida e personalizada de aniversário.

A aplicação será um presente interativo para minha esposa, que completará **25 anos no dia 24 de dezembro**.

O jogo deverá funcionar diretamente no navegador de uma Smart TV, sem necessidade de instalação, autenticação ou conexão com serviços externos.

### Tecnologias obrigatórias
- Angular 20 ou superior.
- TypeScript.
- HTML5 e SCSS.
- Aplicação 100% estática.
- Hospedagem pelo GitHub Pages.
- Nenhuma dependência de backend, banco de dados ou APIs externas.

---

## 2. Conceito visual e experiência

O jogo deverá proporcionar uma experiência visual semelhante a um programa de televisão de perguntas e respostas.

### Identidade visual
- Tema principal: aniversário, comemoração e Natal.
- Combinar elementos de aniversário com elementos natalinos de maneira elegante e divertida.
- Utilizar cores festivas, iluminação, brilhos, confetes e elementos decorativos.
- Desenvolver uma identidade visual própria, evitando uma aparência genérica de formulário de perguntas.
- Utilizar animações suaves e efeitos visuais durante toda a experiência.

### Elementos visuais
- Fundo temático com elementos decorativos animados.
- Partículas, brilhos e confetes em momentos especiais.
- Transições animadas entre as telas.
- Efeitos visuais nas imagens associadas às perguntas.
- Animações de pontuação e premiação.
- Destaque visual para respostas corretas e incorretas.

As imagens das perguntas deverão fazer parte da composição visual da tela, podendo ser utilizadas como plano de fundo, ilustrações laterais ou elementos sobrepostos, sempre preservando a legibilidade do conteúdo.

---

## 3. Compatibilidade com Smart TVs

Este é um requisito prioritário do projeto.

A aplicação deverá ser desenvolvida considerando as limitações dos navegadores de Smart TVs.

### Requisitos de compatibilidade
- Interface responsiva, priorizando telas de televisão (16:9).
- Layout otimizado para resoluções Full HD (1920x1080) e HD (1280x720).
- Não depender de funcionalidades exclusivas de navegadores modernos de desktop.
- Evitar bibliotecas pesadas e efeitos que possam comprometer o desempenho.
- Evitar animações excessivamente complexas.
- Não utilizar interações que dependam exclusivamente de mouse ou touchscreen.

### Navegação por controle remoto
Implementar suporte à navegação utilizando as teclas direcionais do controle remoto:

- ArrowUp: navegar para a opção anterior.
- ArrowDown: navegar para a próxima opção.
- ArrowLeft e ArrowRight: navegação entre elementos quando aplicável.
- Enter: selecionar a opção em foco.
- Backspace/Escape: não permitir voltar para questões anteriores já respondidas.

O elemento selecionado deverá apresentar um destaque visual evidente (focus state), permitindo identificar facilmente onde o usuário está navegando.

Também deverá ser possível utilizar um mouse, quando disponível.

---

## 4. Arquitetura e configuração

O projeto deverá ser totalmente parametrizável por meio de um arquivo JSON local.

Não deverá ser necessário modificar componentes ou regras de negócio para personalizar o aniversário, alterar perguntas, imagens, valores ou premiações.

### 4.1 Arquivo de configuração

Criar um arquivo `assets/config/game-config.json` contendo as configurações do jogo.

Estrutura conceitual:

```json
{
  "game": {
    "title": "Birthday Game",
    "birthdayPerson": "Nome da aniversariante",
    "age": 25,
    "birthdayDate": "24/12",
    "welcomeMessage": "Seja bem-vinda ao seu jogo!",
    "currency": "BRL",
    "questionReward": 100,
    "shuffleQuestions": true,
    "shuffleAnswers": true
  },
  "prize": {
    "surpriseEnabled": true,
    "surpriseTitle": "Seu presente especial",
    "surpriseMessage": "Você merece muito mais que isso!",
    "moneyMessage": "Solicite seu PIX ao seu marido ❤️"
  },
  "questions": [
    {
      "id": 1,
      "question": "Qual é a resposta desta pergunta?",
      "image": "assets/images/questions/question-01.jpg",
      "answers": [
        {
          "id": "a",
          "text": "Alternativa A",
          "correct": true
        },
        {
          "id": "b",
          "text": "Alternativa B",
          "correct": false
        },
        {
          "id": "c",
          "text": "Alternativa C",
          "correct": false
        },
        {
          "id": "d",
          "text": "Alternativa D",
          "correct": false
        }
      ]
    }
  ]
}
```

A estrutura poderá ser aprimorada durante o desenvolvimento, desde que preserve a facilidade de parametrização.

### 4.2 Dados iniciais

Criar um JSON inicial com:
- Nome fictício para a aniversariante.
- Perguntas demonstrativas.
- Quatro alternativas por pergunta.
- Imagens demonstrativas locais.
- Valores de premiação configurados.
- Premiação surpresa habilitada.

As perguntas e imagens deverão ser exemplos fictícios, permitindo substituição posterior sem alterações no código.

### 4.3 Organização dos arquivos

Organizar as imagens em diretórios locais:

```text
src/
  assets/
    config/
      game-config.json
    images/
      background/
      decorations/
      questions/
      prizes/
```

Não utilizar imagens carregadas de URLs externas.

---

## 5. Regras de negócio

### 5.1 Tela inicial

Ao acessar a aplicação, o usuário deverá visualizar uma tela de boas-vindas.

Conteúdo:
- Nome da aniversariante.
- Mensagem personalizada de boas-vindas.
- Elementos visuais de aniversário e Natal.
- Botão "INICIAR JOGO".

Não haverá autenticação ou qualquer etapa intermediária.

Ao selecionar iniciar, executar uma transição animada para a primeira pergunta.

### 5.2 Organização das perguntas

- Todas as perguntas deverão ser carregadas a partir do JSON.
- A ordem das perguntas deverá ser aleatória quando `shuffleQuestions` estiver habilitado.
- A ordem das alternativas também deverá ser aleatória quando `shuffleAnswers` estiver habilitado.
- As alternativas não deverão apresentar letras ou numerações (A, B, C, D).
- Cada pergunta deverá possuir uma imagem associada.
- Exibir apenas uma pergunta por vez.
- Não permitir retornar a perguntas anteriores.

### 5.3 Tela de perguntas

A interface deverá apresentar:

**Cabeçalho:**
- Nome do jogo ou identificação do aniversário.
- Saldo acumulado até o momento.
- Progresso do jogo (exemplo: pergunta 3 de 10).

**Área principal:**
- Pergunta atual em destaque.
- Imagem associada à pergunta.
- Quatro alternativas disponíveis.

**Rodapé:**
- Elementos decorativos.
- Indicador de progresso, quando aplicável.

O saldo deverá permanecer visível durante todas as perguntas.

### 5.4 Resposta correta

Quando o usuário selecionar uma alternativa correta:

1. Bloquear temporariamente as demais alternativas.
2. Destacar a alternativa selecionada em verde.
3. Exibir uma animação de resposta correta.
4. Apresentar o valor conquistado (exemplo: + R$ 100).
5. Animar a atualização do saldo acumulado.
6. Após a animação, disponibilizar a próxima pergunta.

### 5.5 Resposta incorreta

Quando o usuário selecionar uma alternativa incorreta:

1. Bloquear temporariamente as demais alternativas.
2. Destacar a alternativa selecionada em vermelho.
3. Exibir uma animação indicando que a resposta está incorreta.
4. Apresentar o valor da questão como prêmio perdido.
5. Não subtrair nenhum valor já acumulado.
6. Após a animação, disponibilizar a próxima pergunta.

**Importante:** o valor da questão incorreta não deverá ser adicionado ao saldo, mas também não deverá reduzir o saldo já conquistado.

### 5.6 Controle do saldo

O saldo deverá ser calculado considerando exclusivamente as respostas corretas.

Fórmula:

`Saldo = Quantidade de respostas corretas × Valor por questão`

O valor por questão deverá ser configurável no JSON.

O saldo deverá ser exibido em formato monetário brasileiro (R$).

---

## 6. Persistência da rodada

Utilizar `sessionStorage` para armazenar o estado da rodada atual.

Persistir:
- Identificação da rodada.
- Ordem aleatória das perguntas.
- Ordem aleatória das alternativas.
- Índice da pergunta atual.
- Perguntas já respondidas.
- Respostas selecionadas.
- Quantidade de acertos.
- Saldo acumulado.
- Estado atual do jogo.

### Regras
- Ao atualizar a página, recuperar a rodada em andamento.
- Não permitir responder novamente perguntas já respondidas.
- Não permitir voltar para perguntas anteriores.
- Não permitir alterar respostas já registradas.
- Ao finalizar o jogo, preservar o resultado até a conclusão da experiência.
- Uma nova rodada deverá começar somente quando o usuário iniciar uma nova partida.

Não é necessário utilizar localStorage ou qualquer persistência em servidor.

---

## 7. Tela final — Escolha do prêmio

Após responder todas as perguntas, apresentar uma transição especial para a tela de premiação.

Exibir uma mensagem personalizada de parabéns, o saldo conquistado e duas opções de prêmio.

### Opção 1 — Prêmio em dinheiro

Exibir:
- Valor total acumulado.
- Uma representação visual de dinheiro ou presente.
- Texto: "Quero meu prêmio em dinheiro!"

### Opção 2 — Presente surpresa

Exibir:
- Uma representação visual de presente embrulhado.
- Efeitos de brilho e animações.
- Texto: "Quero meu presente surpresa!"

As duas opções deverão ser apresentadas de maneira igualmente atrativa.

### 7.1 Regra de premiação parametrizável

A propriedade `surpriseEnabled` deverá controlar o comportamento da escolha final.

**Cenário A: `surpriseEnabled = true`**

Independentemente da opção selecionada, o resultado final deverá ser o presente surpresa.

Caso a aniversariante selecione o prêmio em dinheiro, exibir uma mensagem especial:

"Você merece mais que isso, então fique com o presente surpresa! ❤️"

Caso selecione o presente surpresa, apresentar diretamente a revelação.

**Cenário B: `surpriseEnabled = false`**

A escolha da aniversariante deverá ser respeitada.

Se escolher o prêmio em dinheiro:
- Exibir o valor acumulado.
- Exibir a mensagem: "Solicite seu PIX ao seu marido ❤️".

Se escolher o presente surpresa:
- Exibir a tela de revelação do presente surpresa.

### 7.2 Revelação do presente surpresa

Criar uma tela exclusiva para revelar o presente.

A experiência deverá conter:
- Animação de abertura de presente.
- Efeitos de confetes e brilho.
- Mensagem personalizada.
- Espaço para inserir posteriormente uma imagem ou descrição do presente.

O conteúdo do presente deverá ser parametrizável no JSON.

---

## 8. Animações e efeitos

A aplicação deverá apresentar animações em momentos estratégicos, sem comprometer a performance.

Animações esperadas:

| Momento | Efeito |
|---|---|
| Entrada no jogo | Fade-in e elementos festivos |
| Início da partida | Transição para a pergunta |
| Exibição da pergunta | Entrada animada da imagem e texto |
| Seleção correta | Destaque verde e partículas |
| Seleção incorreta | Destaque vermelho e efeito visual |
| Atualização do saldo | Contador animado |
| Próxima pergunta | Transição suave |
| Finalização | Confetes e celebração |
| Escolha do prêmio | Destaque das opções |
| Revelação surpresa | Animação de abertura de presente |

Priorizar CSS e recursos nativos do navegador. Evitar dependências desnecessárias.

Respeitar `prefers-reduced-motion`, disponibilizando uma experiência simplificada quando solicitado pelo sistema.

---

## 9. Requisitos técnicos e qualidade

- Utilizar Angular 20 ou superior.
- Adotar componentes standalone.
- Utilizar TypeScript com tipagem adequada.
- Separar componentes visuais, modelos, serviços e regras de negócio.
- Centralizar o gerenciamento do estado da partida.
- Evitar duplicação de código.
- Não concentrar toda a lógica em um único componente.
- Utilizar boas práticas de organização e manutenção.
- Não utilizar backend, banco de dados ou APIs externas.
- Não exigir variáveis de ambiente para execução.
- Garantir carregamento das imagens e configurações locais.
- Tratar erros de carregamento do JSON.
- Implementar fallback visual para imagens inexistentes.
- Garantir que o jogo funcione mesmo sem conexão com a internet após os arquivos terem sido carregados.

### Compatibilidade com GitHub Pages

Preparar o projeto para publicação no GitHub Pages.

- Configurar corretamente o `baseHref`.
- Garantir funcionamento em publicação dentro de um subdiretório do GitHub Pages.
- Evitar problemas com caminhos relativos de imagens e arquivos JSON.
- Configurar fallback ou estratégia de navegação compatível com hospedagem estática.
- Criar um workflow GitHub Actions para build e publicação automática a partir da branch principal.

---

## 10. README.md

Criar um README visualmente atrativo e profissional para o repositório GitHub.

O documento deverá conter:
- Nome e descrição do Birthday Game.
- Objetivo do projeto.
- Principais funcionalidades.
- Tecnologias utilizadas.
- Estrutura do projeto.
- Como executar localmente.
- Como personalizar o JSON.
- Como adicionar ou substituir imagens.
- Como configurar as perguntas e premiações.
- Como realizar o deploy no GitHub Pages.
- Link da aplicação publicada (deixar preparado para preenchimento).

Adicionar um destaque informando que o projeto foi desenvolvido **100% com auxílio de Inteligência Artificial, a partir de instruções e requisitos definidos pelo idealizador**.

O README deverá ter uma apresentação visual agradável, utilizando emojis, seções organizadas e identidade temática do projeto.

---

## 11. Critérios de aceite

O projeto será considerado concluído quando:

1. A aplicação iniciar diretamente na tela de boas-vindas.
2. O jogo funcionar sem autenticação.
3. Todas as configurações forem carregadas do JSON local.
4. As perguntas e alternativas forem embaralhadas corretamente.
5. Cada pergunta exibir sua imagem correspondente.
6. O controle remoto conseguir navegar e selecionar as alternativas.
7. Respostas corretas adicionarem o valor configurado ao saldo.
8. Respostas incorretas não reduzirem o saldo acumulado.
9. O saldo permanecer visível e atualizado.
10. Não for possível responder novamente ou retornar a perguntas anteriores.
11. A rodada for recuperada após atualização da página.
12. A tela de premiação aparecer após a última pergunta.
13. O comportamento de `surpriseEnabled` funcionar corretamente.
14. A revelação do presente surpresa funcionar.
15. O jogo apresentar animações e identidade visual festiva.
16. A aplicação funcionar em resolução HD e Full HD.
17. O projeto puder ser publicado e executado pelo GitHub Pages.
18. O README estiver completo.

---

## 12. Diretrizes de execução para o agente de IA

Desenvolva o projeto com autonomia técnica, respeitando todos os requisitos funcionais e de negócio descritos neste documento.

### Ordem de execução

1. Inicializar o projeto Angular e configurar sua estrutura.
2. Definir os modelos TypeScript e o JSON de configuração.
3. Implementar o carregamento das configurações.
4. Desenvolver o gerenciamento de estado e persistência da rodada.
5. Implementar as regras de negócio das perguntas e premiações.
6. Desenvolver a interface visual de cada etapa.
7. Implementar as animações e efeitos.
8. Implementar a navegação por controle remoto.
9. Validar a responsividade e compatibilidade.
10. Configurar o GitHub Actions e o GitHub Pages.
11. Criar o README.
12. Executar build e testes para validar o funcionamento.

### Orientações importantes

- Não simplificar a experiência visual para um simples questionário.
- Priorizar uma experiência imersiva de game show.
- Tomar decisões técnicas coerentes sem solicitar aprovação para cada detalhe de implementação.
- Não adicionar funcionalidades que contrariem as regras de negócio.
- Não substituir imagens locais por imagens externas.
- Não deixar funcionalidades apenas simuladas visualmente: os fluxos devem funcionar de verdade.
- Garantir que todos os parâmetros importantes possam ser alterados sem modificar o código-fonte.

**Resultado esperado:** uma aplicação de aniversário divertida, visualmente impressionante, personalizada, funcional em Smart TVs e totalmente independente de infraestrutura externa.