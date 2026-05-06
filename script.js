const tabela = document.getElementById("tabela");
const modal = document.getElementById("modal");
const infoElemento = document.getElementById("infoElemento");
const fechar = document.getElementById("fechar");

const LINHAS = 10;
const COLUNAS = 18;

let matriz = [];

for (let i = 0; i < LINHAS; i++) {
  matriz[i] = [];
  for (let j = 0; j < COLUNAS; j++) {
    matriz[i][j] = null;
  }
}

colecaoElementos.forEach(el => {
  matriz[el.linha - 1][el.coluna - 1] = el;
});

for (let i = 0; i < LINHAS; i++) {
  const tr = document.createElement("tr");

  for (let j = 0; j < COLUNAS; j++) {
    const td = document.createElement("td");
    const el = matriz[i][j];

    if (el) {
      td.style.backgroundColor = el.corGrupo;

      td.innerHTML = `
  <span class="numero">${el.numeroAtomico}</span>
  <strong class="simbolo">${el.simbolo}</strong>
  <span class="nome"><b>${el.nome}</b></span>
`;

      td.addEventListener("click", () => {
        mostrarElemento(el);
      });

    } else {
      td.classList.add("vazio");
    }

    tr.appendChild(td);
  }

  tabela.appendChild(tr);
}

function mostrarElemento(el) {
  infoElemento.innerHTML = `
  <div class="topo" style="border-bottom: 2px solid ${el.corGrupo}">
    <h1>${el.simbolo}</h1>
    <h2>${el.nome}</h2>
    <p>Nº ${el.numeroAtomico}</p>
  </div>

  <div class="infos">
    <p><b>Numero Atomico:</b> ${el.numeroAtomico}</p>
    <p><b>Massa Atomica:</b> ${el.massaAtomica}</p>
    <p><b>Grupo:</b> ${el.grupo}</p>
    <p><b>Estado:</b> ${el.estadoPadrao || "N/A"}</p>
    <p><b>Ponto de Fusão:</b> ${el.pontoDeFusao || "N/A"}</p>
    <p><b>Ponto de Ebulição:</b> ${el.pontoDeEbulicao || "N/A"}</p>
    <p><b>Eletronegatividade:</b> ${el.eletronegatividade || "N/A"}</p>
    <p><b>Configuração:</b> ${el.configuracaoEletronica || "N/A"}</p>
  </div>
`;

  modal.classList.add("ativo");
}

fechar.addEventListener("click", () => {
  modal.classList.remove("ativo");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("ativo");
  }
});
