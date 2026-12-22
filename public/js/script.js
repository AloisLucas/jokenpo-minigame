
  // Emoji de cada jogada
  const EMOJIS = { pedra: "✊", papel: "✋", tesoura: "✌️" };

  // Regras: a primeira jogada ganha da segunda
  const VENCE = { pedra: "tesoura", papel: "pedra", tesoura: "papel" };

  // Lista de opções para o computador sortear
  const OPCOES = ["pedra", "papel", "tesoura"];

  // Pegando os elementos do HTML
  const botoes = document.querySelectorAll(".escolha");
  const maoJogador = document.getElementById("maoJogador");
  const maoComputador = document.getElementById("maoComputador");
  const resultado = document.getElementById("resultado");

  // Pontuação
  const placar = { vitorias: 0, empates: 0, derrotas: 0 };

  // Evita clicar de novo durante a animação
  let jogando = false;

  // Roda quando o jogador clica em um botão
  function jogar(jogadaJogador) {
    if (jogando) return;
    jogando = true;
    botoes.forEach(b => b.disabled = true);
    resultado.className = "";
    resultado.textContent = "Pedra, papel, tesoura...";

    // Começa a animação das mãos
    maoJogador.textContent = "✊";
    maoComputador.textContent = "✊";
    maoJogador.classList.add("balancar");
    maoComputador.classList.add("balancar");

    // "animationend" acontece quando a animação termina
    maoComputador.addEventListener("animationend", function fim() {
      maoComputador.removeEventListener("animationend", fim);
      maoJogador.classList.remove("balancar");
      maoComputador.classList.remove("balancar");

      // Computador sorteia uma jogada
      const jogadaPC = OPCOES[Math.floor(Math.random() * 3)];

      // Mostra as jogadas
      maoJogador.textContent = EMOJIS[jogadaJogador];
      maoComputador.textContent = EMOJIS[jogadaPC];

      mostrarResultado(jogadaJogador, jogadaPC);
      botoes.forEach(b => b.disabled = false);
      jogando = false;
    });
  }

  // Descobre quem ganhou
  function mostrarResultado(jogador, pc) {
    if (jogador === pc) {
      placar.empates++;
      resultado.textContent = "Empate!";
      resultado.className = "empate";
    } else if (VENCE[jogador] === pc) {
      placar.vitorias++;
      resultado.textContent = "Você ganhou! " + jogador + " vence " + pc + ".";
      resultado.className = "vitoria";
    } else {
      placar.derrotas++;
      resultado.textContent = "Você perdeu! " + pc + " vence " + jogador + ".";
      resultado.className = "derrota";
    }
    atualizarPlacar();
  }

  // Mostra a pontuação na tela
  function atualizarPlacar() {
    document.getElementById("pVitorias").textContent = placar.vitorias;
    document.getElementById("pEmpates").textContent = placar.empates;
    document.getElementById("pDerrotas").textContent = placar.derrotas;
  }

  // Volta tudo ao começo
  function reiniciar() {
    placar.vitorias = 0;
    placar.empates = 0;
    placar.derrotas = 0;
    atualizarPlacar();
    maoJogador.textContent = "❔";
    maoComputador.textContent = "❔";
    resultado.className = "";
    resultado.textContent = "Faça sua jogada!";
  }

  // Eventos de clique
  botoes.forEach(b => b.addEventListener("click", () => jogar(b.dataset.jogada)));
  document.getElementById("reiniciar").addEventListener("click", reiniciar);