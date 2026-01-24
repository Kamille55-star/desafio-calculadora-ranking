const nome = "Percy"
const vitorias = 100
const derrotas = 50

const niveis = [
  { max: 10, label: "Ferro" },
  { max: 20, label: "Bronze" },
  { max: 50, label: "Prata" },
  { max: 80, label: "Ouro" },
  { max: 90, label: "Diamante" },
  { max: 100, label: "Lendário" },
  { max: Infinity, label: "Imortal" } // >= 101
];

let saldoFinal = vitorias - derrotas
// Função para calcular saldo e nível (nível baseado em "vitorias" conforme enunciado)
function calcularRankeadas(saldoFinal) {
  // Validações
  if (!Number.isInteger(saldoFinal)) {
    throw new Error ("saldo deve ser números inteiros.");
  }
  if (saldoFinal < 0) {
    throw new Error("Saldo não pode ser negativo.");
  }

}

let nivel = null;
  for (let i = 0; i < niveis.length; i++) {
    if (saldoFinal <= niveis[i].max) {
      nivel = niveis[i].label;
      break; // achou o nível, sai do laço
    }
  }

console.log(`O Herói ${nome} tem de saldo de ${saldoFinal} está no nível de ${nivel}`)