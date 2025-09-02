let remedios = [];

// Cadastrar novo remédio
document.getElementById("formRemedio").addEventListener("submit", (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const horario = document.getElementById("horario").value;

  remedios.push({ nome, horario, tomado: false });
  atualizarLista();

  document.getElementById("formRemedio").reset();
});

// Atualiza a lista de remédios na tela
function atualizarLista() {
  const lista = document.getElementById("listaRemedios");
  lista.innerHTML = "";
  remedios.forEach((r) => {
    const li = document.createElement("li");
    li.textContent = `${emojiPorHorario(r.horario)} ${r.nome} - ${r.horario}`;
    lista.appendChild(li);
  });
}

// Retorna emoji baseado no horário
function emojiPorHorario(horario) {
  const [h, m] = horario.split(":").map(Number);
  if (h >= 6 && h < 12) return "🌅";      // Manhã
  if (h >= 12 && h < 18) return "☀️";     // Tarde
  if (h >= 18 && h <= 23) return "🌙";    // Noite
  return "🛌";                             // Madrugada
}

// Retorna cor de fundo baseado no horário
function corFundoPorHorario(horario) {
  const [h, m] = horario.split(":").map(Number);
  if (h >= 6 && h < 12) return "#FFA500";      // Laranja manhã
  if (h >= 12 && h < 18) return "#1E90FF";     // Azul tarde
  if (h >= 18 && h <= 23) return "#4B0082";    // Roxo noite
  return "#2F4F4F";                             // Cinza madrugada
}

// Verifica os horários a cada 30 segundos
function verificarHorarios() {
  const agora = new Date();
  const horas = agora.getHours().toString().padStart(2, "0");
  const minutos = agora.getMinutes().toString().padStart(2, "0");
  const horaAtual = `${horas}:${minutos}`;

  remedios.forEach((r) => {
    if (r.horario === horaAtual && !r.tomado) {
      mostrarAlerta(r);
    }
  });
}

// Mostra o alerta em tela cheia
function mostrarAlerta(remedio) {
  const alerta = document.getElementById("alerta");
  const mensagem = document.getElementById("mensagem");
  const btnTomei = document.getElementById("btnTomei");
  const status = document.getElementById("status");

  alerta.style.backgroundColor = corFundoPorHorario(remedio.horario);
  mensagem.innerHTML = `<span style="font-size:80px">${emojiPorHorario(remedio.horario)}</span><br>Hora de tomar: ${remedio.nome}`;
  alerta.style.display = "flex";

  // Tocar alarme
  document.getElementById("alarme").play();

  // Clique no botão "Tomei"
  btnTomei.onclick = () => {
    remedio.tomado = true;
    status.innerText = `✅ Você tomou: ${remedio.nome}`;
    alerta.style.display = "none";
  };
}

// Inicia a checagem de horários
setInterval(verificarHorarios, 30000);
