import { AbrigoAnimais } from "./abrigo-animais";

describe("Extras - Abrigo de Animais", () => {
  test("Ordem vazia retorna lista vazia", () => {
    const r = new AbrigoAnimais().encontraPessoas("RATO,BOLA", "BOLA,RATO", "");
    expect(r.erro).toBeFalsy();
    expect(r.lista).toEqual([]);
  });

  test("Brinquedo inválido (não existe no catálogo)", () => {
    const r = new AbrigoAnimais().encontraPessoas("OSSINHO,BOLA", "RATO,BOLA", "Rex");
    expect(r.erro).toBe("Brinquedo inválido");
  });

  test("Brinquedo duplicado na mesma pessoa", () => {
    const r = new AbrigoAnimais().encontraPessoas("RATO,RATO", "BOLA", "Rex");
    expect(r.erro).toBe("Brinquedo inválido");
  });

  test("Animal duplicado na ordem", () => {
    const r = new AbrigoAnimais().encontraPessoas("RATO,BOLA", "RATO,BOLA", "Rex,Rex");
    expect(r.erro).toBe("Animal inválido");
  });

  test("Conflito (ambas as pessoas podem) => abrigo", () => {
  
    const r = new AbrigoAnimais().encontraPessoas(
      "RATO,CAIXA,BOLA",
      "NOVELO,RATO,CAIXA,BOLA",
      "Rex"
    );
    expect(r.erro).toBeFalsy();
    expect(r.lista).toEqual(["Rex - abrigo"]);
  });

  test("Capacidade: 4º animal vai para abrigo (p1 já adotou 3)", () => {
   
    const r = new AbrigoAnimais().encontraPessoas(
      "SKATE,LASER,RATO,BOLA,CAIXA,NOVELO", 
      "",
      "Rex,Zero,Bebe,Loco"
    );
    expect(r.erro).toBeFalsy();
    expect(r.lista).toEqual([
      "Bebe - pessoa 1",
      "Loco - abrigo",
      "Rex - pessoa 1",
      "Zero - pessoa 1",
    ]);
  });

  test("Loco: com subsequência (regra atual), precisa da ordem SKATE,RATO", () => {
  
    const r1 = new AbrigoAnimais().encontraPessoas(
      "RATO,NOVELO,SKATE",
      "BOLA,RATO",
      "Loco"
    );
    expect(r1.erro).toBeFalsy();
    expect(r1.lista).toEqual(["Loco - abrigo"]);

   
    const r2 = new AbrigoAnimais().encontraPessoas(
      "SKATE,CAIXA,RATO",
      "",
      "Loco"
    );
    expect(r2.erro).toBeFalsy();
    expect(r2.lista).toEqual(["Loco - pessoa 1"]);
  });

  test("Conflito permanece abrigo mesmo se p1 já estiver no limite", () => {
    
    const r = new AbrigoAnimais().encontraPessoas(
     
      "SKATE,LASER,RATO,BOLA",
      "NOVELO,SKATE,RATO,CAIXA",
      "Rex,Zero,Bebe,Loco"
    );
    expect(r.erro).toBeFalsy();
    expect(r.lista).toEqual([
      "Bebe - pessoa 1",
      "Loco - abrigo",
      "Rex - pessoa 1",
      "Zero - pessoa 1",
    ]);
  });

  test("Intercalação de brinquedos (subsequência) funciona para Fofo", () => {
    const r = new AbrigoAnimais().encontraPessoas(
      "BOLA,CAIXA,RATO,NOVELO,LASER",
      "BOLA,NOVELO",
      "Fofo"
    );
    expect(r.erro).toBeFalsy();
    expect(r.lista).toEqual(["Fofo - pessoa 1"]);
  });

  test("Tolerância a espaços em branco", () => {
    const r = new AbrigoAnimais().encontraPessoas(
      "  RATO ,  BOLA ",
      " RATO , NOVELO ",
      " Rex , Fofo "
    );
    expect(r.erro).toBeFalsy();
    expect(r.lista).toEqual(["Fofo - abrigo", "Rex - pessoa 1"]);
  });
});
