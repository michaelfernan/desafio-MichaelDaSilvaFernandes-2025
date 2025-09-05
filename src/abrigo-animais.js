const CATALOGO = Object.freeze({
  Rex: { tipo: "cão", favoritos: ["RATO", "BOLA"] },
  Mimi: { tipo: "gato", favoritos: ["BOLA", "LASER"] },
  Fofo: { tipo: "gato", favoritos: ["BOLA", "RATO", "LASER"] },
  Zero: { tipo: "gato", favoritos: ["RATO", "BOLA"] },
  Bola: { tipo: "cão", favoritos: ["CAIXA", "NOVELO"] },
  Bebe: { tipo: "cão", favoritos: ["LASER", "RATO", "BOLA"] },
  Loco: { tipo: "jabuti", favoritos: ["SKATE", "RATO"] },
});

const BRINQUEDOS_VALIDOS = Object.freeze(
  new Set(Object.values(CATALOGO).flatMap((a) => a.favoritos))
);

/** @param {string} txt */
function parseLista(txt) {
  if (!txt || typeof txt !== "string") return [];
  return txt
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

/** @param {string[]} arr */
function hasDuplicates(arr) {
  return new Set(arr).size !== arr.length;
}
function isSubsequence(lista, alvo) {
  let i = 0;
  for (const item of lista) {
    if (item === alvo[i]) i++;
    if (i === alvo.length) return true;
  }
  return false;
}
function validarAnimais(ordem) {
  if (hasDuplicates(ordem)) return "Animal inválido";
  for (const nome of ordem) {
    if (!CATALOGO[nome]) return "Animal inválido";
  }
  return null;
}

function validarBrinquedos(lista) {
  if (hasDuplicates(lista)) return "Brinquedo inválido";
  for (const item of lista) {
    if (!BRINQUEDOS_VALIDOS.has(item)) return "Brinquedo inválido";
  }
  return null;
}

class AbrigoAnimais {
  /**
   * @param {string} brinquedosPessoa1
   * @param {string} brinquedosPessoa2
   * @param {string} ordemAnimais
   * @returns {{lista: string[]} | {erro: string}}
   */
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const p1 = parseLista(brinquedosPessoa1);
    const p2 = parseLista(brinquedosPessoa2);
    const ordem = parseLista(ordemAnimais);

    const errB1 = validarBrinquedos(p1);
    if (errB1) return { erro: errB1 };

    const errB2 = validarBrinquedos(p2);
    if (errB2) return { erro: errB2 };

    const errA = validarAnimais(ordem);
    if (errA) return { erro: errA };

    const adocoes = { 1: 0, 2: 0 };
    const decisoes = [];
    for (const nome of ordem) {
      const favs = CATALOGO[nome].favoritos;

      const p1Ok = isSubsequence(p1, favs);
      const p2Ok = isSubsequence(p2, favs);

      let destino = "abrigo";
      if (p1Ok && p2Ok) {
        destino = "abrigo";
      } else if (p1Ok && adocoes[1] < 3) {
        destino = "pessoa 1";
        adocoes[1]++;
      } else if (p2Ok && adocoes[2] < 3) {
        destino = "pessoa 2";
        adocoes[2]++;
      }

      decisoes.push({ nome, destino });
    }

    const lista = decisoes
      .sort((a, b) => a.nome.localeCompare(b.nome))
      .map((d) => `${d.nome} - ${d.destino}`);

    return { lista };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
