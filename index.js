class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome
        this.idade = idade
        this.tipo = tipo.toLowerCase()
    }

    definirAtaque() {
        let ataque

        switch (this.tipo) {
            case "mago":
                ataque = "magia"
                break;
            case "guerreiro":
                ataque = "espada"
                break;

            case "monge":
                ataque = "artes marciais"
                break;

            case "ninja":
                ataque = "shuriken"
                break;

        }

        return ataque
    }

    atacar() {
        const ataque = this.definirAtaque()
        console.log(`O ${this.tipo} atacou usando ${ataque}`)
    }
}

console.log("--- Exemplo 1: O Mago ---");
const heroiMago = new Heroi("Merlin", 1000, "Mago");
heroiMago.atacar();

console.log("\n--- Exemplo 2: O Guerreiro ---");
const heroiGuerreiro = new Heroi("Herculis", 35, "Guerreiro");
heroiGuerreiro.atacar();

console.log("\n--- Exemplo 3: O Monge ---");
const heroiMonge = new Heroi("Shaolin", 50, "Monge");
heroiMonge.atacar();

console.log("\n--- Exemplo 4: O Ninja ---");
const heroiNinja = new Heroi("Black", 28, "Ninja");
heroiNinja.atacar();
