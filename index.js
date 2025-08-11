// Classe mãe (Abstração)
class Personagem {
    constructor(nome) {
        this.nome = nome;
    }

    atacar() {
        console.log(`${this.nome} está atacando.`);
    }
}

// Classes filhas (Herança)
class Guerreiro extends Personagem {
    atacar() {
        console.log(`${this.nome} ataca com espada!`);
    }
}

class Mago extends Personagem {
    atacar() {
        console.log(`${this.nome} lança um feitiço!`);
    }
}

class ninja extends Personagem {
    atacar() {
        console.log(`${this.nome} lança uma Shuriken!`);
    }
}


// Polimorfismo
const personagens = [
    new Guerreiro("Arthur"),
    new Mago("Merlin"),
    new ninja ("Janderson Matias")
];

personagens.forEach(p => p.atacar())