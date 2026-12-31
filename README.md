<p align="center">
  <a href="https://luispereiralabs.com/projetos/color-blind.html"><img src="https://luispereiralabs.com/assets/color-blind/page-cover.webp" alt="Capa do projeto Color Blind" width="100%"></a>
</p>

<h1 align="center">Color Blind</h1>

<p align="center">Liga todas as lâmpadas pela ordem certa, antes que o tempo acabe.</p>

<p align="center">
  <a href="https://luispereira1999.itch.io/color-blind"><img src="https://img.shields.io/badge/Jogar_no_itch.io-b31ccf?style=for-the-badge&logo=itchdotio&logoColor=white" alt="Jogar no itch.io"></a>
  <a href="https://luispereiralabs.com/projetos/color-blind.html"><img src="https://img.shields.io/badge/Ver_no_portfolio-392358?style=for-the-badge" alt="Ver no portfolio"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-392358?logo=react&logoColor=03e9f4" alt="React">
  <img src="https://img.shields.io/badge/JavaScript-392358?logo=javascript&logoColor=03e9f4" alt="JavaScript">
  <img src="https://img.shields.io/badge/HTML-392358?logo=html5&logoColor=03e9f4" alt="HTML">
  <img src="https://img.shields.io/badge/CSS-392358?logo=css&logoColor=03e9f4" alt="CSS">
</p>

## Sobre o projeto

Color Blind é um jogo de quebra-cabeças 2D, para jogares no navegador do computador. Exploras 5 níveis e usas a tua inteligência e habilidade para decifrar a ordem das cores.

| Ano | 2022 |
| :-- | :-- |
| **Plataforma** | Web, no computador |
| **Contexto** | Projeto universitário de Programação e Desenvolvimento Web, Licenciatura em Engenharia em Desenvolvimento de Jogos Digitais, Instituto Politécnico do Cávado e do Ave |
| **Equipa** | Luís Pereira, Vânia Pereira |

## Imagens

<p align="center">
  <img src="https://luispereiralabs.com/assets/color-blind/1.webp" alt="Início de um nível" width="32%">
  <img src="https://luispereiralabs.com/assets/color-blind/2.webp" alt="Porta de saída de um nível" width="32%">
  <img src="https://luispereiralabs.com/assets/color-blind/3.webp" alt="Sala com uma lâmpada" width="32%">
</p>

## Controlos

| Ação | Tecla |
| :-- | :-- |
| Andar | <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> |
| Interagir | <kbd>Espaço</kbd> |

## Como executar

Precisas do [Node.js](https://nodejs.org).

1. Clona o repositório e instala as dependências:

   ```sh
   git clone https://github.com/luispereira1999/color-blind.git
   cd color-blind
   npm install
   ```

2. Inicia o jogo e abre http://localhost:3000:

   ```sh
   npm start
   ```

## Estrutura

O código está em `src/`:

| Pasta | O que tem |
| :-- | :-- |
| `components/` | Menu e jogo, em React |
| `managers/` | Níveis, mapa, câmara, teclado, animações e tempo |
| `sprites/` | Jogador, lâmpadas, portas e inimigos |
| `particles/` | Efeitos de partículas |
| `services/` e `utils/` | Cores, colisões e interface |
| `assets/` | Imagens, músicas e sons |

## Licença

Código disponível com a licença [MIT](LICENSE).
