/*
 * Aventura na Amazônia Azul
 * Navegação baseada nos slides do PowerPoint enviado pela autora.
 * Perguntas: slides 2, 5, 8, 11 e 14.
 * Acertos: slides 3, 6, 9, 12 e 15.
 * Respostas incorretas: slides 4, 7, 10, 13 e 16.
 * Encerramento: slide 17. Certificado: slide 18.
 */

const perguntas = [
  {
    slidePergunta: 2,
    slideAcerto: 3,
    slideErro: 4,
    correta: 1,
    enunciado: "O que é Amazônia Azul?",
    alternativas: [
      "Uma floresta localizada perto do mar",
      "Uma grande área marítima brasileira, importante para o país",
      "Uma ilha brasileira no Oceano Pacífico"
    ]
  },
  {
    slidePergunta: 5,
    slideAcerto: 6,
    slideErro: 7,
    correta: 0,
    enunciado: "Por que os oceanos são importantes?",
    alternativas: [
      "Porque ajudam a regular o clima da Terra.",
      "Porque impedem que chova",
      "Porque existem apenas para os animais marinhos"
    ]
  },
  {
    slidePergunta: 8,
    slideAcerto: 9,
    slideErro: 10,
    correta: 1,
    enunciado: "Onde vivem muitos animais e plantas marinhas?",
    alternativas: [
      "Somente nas praias",
      "Nos oceanos e em ambientes como recifes, corais e manguezais",
      "Apenas em rios de água doce"
    ]
  },
  {
    slidePergunta: 11,
    slideAcerto: 12,
    slideErro: 13,
    correta: 0,
    enunciado: "O que pode acontecer quando jogamos plástico no mar?",
    alternativas: [
      "Os animais podem confundir o plástico com alimentos ou ficar presos nele",
      "O plástico desaparece imediatamente",
      "A água fica mais limpa"
    ]
  },
  {
    slidePergunta: 14,
    slideAcerto: 15,
    slideErro: 16,
    correta: 2,
    enunciado: "Qual atitude ajuda a proteger os oceanos?",
    alternativas: [
      "Jogar lixo na areia, perto da água do mar",
      "Deixar embalagens na praia",
      "Descartar o lixo corretamente e evitar plásticos desnecessários"
    ]
  }
];

const slideImage = document.getElementById("slide-image");
const hotspots = document.getElementById("hotspots");
const statusText = document.getElementById("status");
const controls = document.getElementById("controls");

let perguntaAtual = 0;
let pontuacao = 0;
let respostaRegistrada = false;
let telaAtual = "inicio";

function caminhoSlide(numero) {
  return `assets/slides/slide-${String(numero).padStart(2, "0")}.jpg`;
}

function limparInterface() {
  hotspots.replaceChildren();
  controls.replaceChildren();
}

function mostrarSlide(numero, descricao) {
  slideImage.src = caminhoSlide(numero);
  slideImage.alt = descricao || `Tela ${numero} da Aventura na Amazônia Azul`;
}

function criarBotao(texto, acao, destaque = false) {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.className = destaque ? "action-button primary" : "action-button";
  botao.textContent = texto;
  botao.addEventListener("click", acao);
  controls.appendChild(botao);
  return botao;
}

function iniciar() {
  perguntaAtual = 0;
  pontuacao = 0;
  respostaRegistrada = false;
  mostrarPergunta();
}

function mostrarInicio() {
  telaAtual = "inicio";
  limparInterface();
  mostrarSlide(1, "Tela inicial da Aventura na Amazônia Azul, com botão Iniciar a aventura.");
  statusText.textContent = "Selecione “Iniciar a aventura” na tela.";

  const iniciarHitbox = document.createElement("button");
  iniciarHitbox.type = "button";
  iniciarHitbox.className = "hitbox start-hitbox";
  iniciarHitbox.setAttribute("aria-label", "Iniciar a aventura");
  iniciarHitbox.addEventListener("click", iniciar);
  hotspots.appendChild(iniciarHitbox);
}

function mostrarPergunta() {
  telaAtual = "pergunta";
  respostaRegistrada = false;
  limparInterface();

  const item = perguntas[perguntaAtual];
  mostrarSlide(
    item.slidePergunta,
    `Pergunta ${perguntaAtual + 1} de 5: ${item.enunciado}. Três alternativas, A, B e C.`
  );
  statusText.textContent = `Pergunta ${perguntaAtual + 1} de 5 — Pontuação: ${pontuacao}`;

  ["A", "B", "C"].forEach((letra, indice) => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = `hitbox answer-hitbox answer-${letra.toLowerCase()}`;
    botao.setAttribute("aria-label", `Alternativa ${letra}: ${item.alternativas[indice]}`);
    botao.addEventListener("click", () => selecionarResposta(indice));
    hotspots.appendChild(botao);
  });
}

function selecionarResposta(indiceSelecionado) {
  if (telaAtual !== "pergunta" || respostaRegistrada) return;
  respostaRegistrada = true;

  const item = perguntas[perguntaAtual];
  const acertou = indiceSelecionado === item.correta;

  if (acertou) pontuacao += 1;

  telaAtual = acertou ? "acerto" : "erro";
  limparInterface();

  const numeroSlide = acertou ? item.slideAcerto : item.slideErro;
  const letraCorreta = ["A", "B", "C"][item.correta];
  const descricao = acertou
    ? `Resposta correta. Muito bem! Você acertou a pergunta ${perguntaAtual + 1}.`
    : `Resposta incorreta. A resposta correta é a alternativa ${letraCorreta}: ${item.alternativas[item.correta]}.`;

  mostrarSlide(numeroSlide, descricao);
  statusText.textContent = `Pergunta ${perguntaAtual + 1} de 5 — Pontuação: ${pontuacao}`;
  criarBotao(
    perguntaAtual === perguntas.length - 1 ? "Concluir aventura" : "Próxima pergunta",
    avancar,
    true
  );
}

function avancar() {
  if (telaAtual !== "acerto" && telaAtual !== "erro") return;

  perguntaAtual += 1;
  if (perguntaAtual < perguntas.length) {
    mostrarPergunta();
  } else {
    mostrarResultado();
  }
}

function mostrarResultado() {
  telaAtual = "resultado";
  limparInterface();
  mostrarSlide(17, "Parabéns por participar! Você aprendeu coisas importantes sobre os oceanos e receberá seu certificado de participação: Protetor ou Protetora dos Oceanos.");
  statusText.textContent = `Aventura concluída — você acertou ${pontuacao} de 5 perguntas.`;
  criarBotao("Visualizar certificado", mostrarCertificado, true);
  criarBotao("Jogar novamente", mostrarInicio, false);
}

function mostrarCertificado() {
  telaAtual = "certificado";
  limparInterface();
  slideImage.src = "assets/slides/certificate-18.jpg";
  slideImage.alt = "Certificado de participação Protetor(a) dos Oceanos, conforme o slide 18 da apresentação.";
  statusText.textContent = "Certificado de participação — para imprimir e preencher o nome da criança à mão.";
  criarBotao("Imprimir certificado", () => window.print(), true);
  criarBotao("Voltar ao resultado", mostrarResultado, false);
}

mostrarInicio();
