// ============================================================
//  EXERCÍCIO — Orientação a Objetos com JavaScript
//  Branch: oo_js
// ============================================================

// ──────────────────────────────────────────────────────────────
//  CLASSE BASE (abstração)
// ──────────────────────────────────────────────────────────────
class Animal {
    constructor(nome, idade, som) {
        this.nome   = nome;
        this.idade  = idade;
        this.som    = som;
    }

    falar() {
        console.log(`${this.nome} faz: ${this.som}!`);
    }

    apresentar() {
        console.log(`Olá! Eu sou ${this.nome} e tenho ${this.idade} ano(s).`);
    }

    toString() {
        return `[Animal] nome: ${this.nome} | idade: ${this.idade}`;
    }
}


// ──────────────────────────────────────────────────────────────
//  CLASSE HERDEIRA 1 — Cachorro
// ──────────────────────────────────────────────────────────────
class Cachorro extends Animal {
    constructor(nome, idade, raca) {
        super(nome, idade, 'Au Au');   // chama o construtor da classe pai
        this.raca = raca;
    }

    // método exclusivo da subclasse
    buscarBola() {
        console.log(`${this.nome} foi buscar a bola! 🎾`);
    }

    // sobrescrita do método da classe pai
    apresentar() {
        super.apresentar();            // aproveita o método do pai
        console.log(`Minha raça é ${this.raca}.`);
    }
}


// ──────────────────────────────────────────────────────────────
//  CLASSE HERDEIRA 2 — Gato
// ──────────────────────────────────────────────────────────────
class Gato extends Animal {
    constructor(nome, idade, cor) {
        super(nome, idade, 'Miau');
        this.cor = cor;
    }

    // método exclusivo da subclasse
    arranhar() {
        console.log(`${this.nome} arranhou o sofá! 🛋️`);
    }

    // sobrescrita do método da classe pai
    apresentar() {
        super.apresentar();
        console.log(`Minha cor é ${this.cor}.`);
    }
}


// ──────────────────────────────────────────────────────────────
//  INSTÂNCIAS DE OBJETOS (pelo menos três)
// ──────────────────────────────────────────────────────────────

const cachorro1 = new Cachorro('Rex',   3, 'Labrador');
const cachorro2 = new Cachorro('Bolinha', 1, 'Poodle');
const gato1     = new Gato('Mimi',     5, 'laranja');


// ──────────────────────────────────────────────────────────────
//  TESTANDO OS OBJETOS
// ──────────────────────────────────────────────────────────────

console.log('======= Rex =======');
cachorro1.apresentar();
cachorro1.falar();
cachorro1.buscarBola();

console.log('\n======= Bolinha =======');
cachorro2.apresentar();
cachorro2.falar();
cachorro2.buscarBola();

console.log('\n======= Mimi =======');
gato1.apresentar();
gato1.falar();
gato1.arranhar();

// Verificando herança com instanceof
console.log('\n======= Verificando herança =======');
console.log('cachorro1 é Animal?  ', cachorro1 instanceof Animal);    // true
console.log('cachorro1 é Cachorro?', cachorro1 instanceof Cachorro);  // true
console.log('cachorro1 é Gato?    ', cachorro1 instanceof Gato);      // false
console.log('gato1 é Animal?      ', gato1 instanceof Animal);        // true
