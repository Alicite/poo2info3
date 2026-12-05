export class Veiculo {
    #dono;

    constructor(marca, cor, dono){
        this.marca = marca;
        this.cor = cor;
        this.#dono = dono;
        console.log('Classe Veiculo instanciada');
    }

    //setter
    adicionarDono(dono) {
        this.#dono = dono;
    }

    //getter
    revelarDono() {
        console.log(this.#dono)
    }

    acelerar(){
        console.log('Vruuuuum...');
    }

    abrirPorta() {
        throw new Error("método não implementado!")
    }
}