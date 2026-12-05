import { Veiculo } from "./Veiculo.js";

export class Carro extends Veiculo {
    constructor(marca, cor, dono, lugares){
        super(marca, cor, dono);
        this.lugares = lugares;
    }
    
    ligarSom(musica=undefined) {
        if (musica){
            console.log('Tocando a musica: ' + musica)
        } else {
            console.log('Tocando musica...')
        }
    }

    // abrirPorta() {
    //     console.log('Porta do carro aberta!')
    // }
}