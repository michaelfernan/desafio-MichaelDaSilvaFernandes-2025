// demo.js
import { AbrigoAnimais } from "./src/abrigo-animais.js";

function rodarDemo() {
  const abrigo = new AbrigoAnimais();

  const casos = [
    {
      desc: "Exemplo válido (Rex e Fofo)",
      p1: "RATO,BOLA",
      p2: "RATO,NOVELO",
      ordem: "Rex,Fofo",
    },
    {
      desc: "Exemplo inválido (animal desconhecido)",
      p1: "CAIXA,RATO",
      p2: "RATO,BOLA",
      ordem: "Lulu",
    },
    {
      desc: "Exemplo intercalando brinquedos (Mimi e Fofo)",
      p1: "BOLA,LASER",
      p2: "BOLA,NOVELO,RATO,LASER",
      ordem: "Mimi,Fofo,Rex,Bola",
    },
    {
      desc: "Exemplo com Loco (ordem SKATE,RATO válida)",
      p1: "SKATE,RATO",
      p2: "BOLA",
      ordem: "Loco",
    },
  ];

  for (const { desc, p1, p2, ordem } of casos) {
    console.log("\n---", desc, "---");
    const resultado = abrigo.encontraPessoas(p1, p2, ordem);
    console.log("Entrada:");
    console.log("Pessoa 1:", p1);
    console.log("Pessoa 2:", p2);
    console.log("Ordem animais:", ordem);
    console.log("Saída:", JSON.stringify(resultado, null, 2));
  }
}

rodarDemo();
