const btnXp = document.querySelector("#btn-xp");
const spanXp = document.querySelector("#hero-xp");

const heroi = {
    nome: "Danielly",
    nivel: 500,
    classe: "Aspirante a Dev",
    vida: 100,
    mana: 1400,
    xp: 0
};

console.log("Portfólio do Herói: magia JavaScript iniciada!");

function preencherPainel() { // inicialização
  document.querySelector("#hero-nome").textContent = heroi.nome;
  document.querySelector("#hero-classe").textContent = heroi.classe;
  document.querySelector("#hero-nivel").textContent = heroi.nivel;
  document.querySelector("#hero-xp").textContent = heroi.xp;
}   

preencherPainel();

function subirNivel(xp){
    nivel = Math.floor(xp / 100) + 1;
    return nivel;
}

btnXp.addEventListener("click", function () { // aumentar xp
  heroi.xp += 10;
  spanXp.textContent = heroi.xp;
  heroi.nivel = subirNivel(heroi.xp);
  document.querySelector("#hero-nivel").textContent = heroi.nivel;

  if (heroi.xp % 100 === 0) {
    alert(`${heroi.nome} evoluiu para o nível ${heroi.nivel}!`);
  }
});


function validarFormulario(event) { // validacao de formulario
  event.preventDefault();
  const form = event.target;

  const nome = form.querySelector("#nome").value.trim();
  const email = form.querySelector("#email").value.trim();
  const mensagem = document.createElement("p");
  mensagem.id = "mensagem-form";
  mensagem.style.marginTop = "10px";

  const antiga = form.querySelector("#mensagem-form");
  if (antiga) antiga.remove();

// verificacao
  if (!nome || !email) {
    mensagem.textContent = "Por favor, preencha todos os campos obrigatórios!";
    mensagem.style.color = "red";
    form.appendChild(mensagem);
    return false;
  }

  if (!email.includes("@")) {
    mensagem.textContent = "E-mail inválido!";
    mensagem.style.color = "red";
    form.appendChild(mensagem);
    return false;
  }
}

const form = document.querySelector("#contato form");
form.addEventListener("submit", validarFormulario);

async function buscarHeroi() {
  try {
    const resposta = await fetch("https://jsonplaceholder.typicode.com/users/1");
    const dados = await resposta.json();
    console.log("Resultado da API:", dados);
    alert(`API retornou o herói: ${dados.name}`);
  } catch (erro) {
    console.error("Erro na requisição:", erro);
    alert("Erro ao buscar o herói!");
  }
}

buscarHeroi();