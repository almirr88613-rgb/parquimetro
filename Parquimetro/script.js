class Parquimetro {
    constructor() {
        this.input = document.getElementById('valorInserido');
        this.btn = document.getElementById('btnCalcular');
        this.msgTempo = document.getElementById('mensagemTempo');
        this.msgTroco = document.getElementById('mensagemTroco');
        
        // Inicia o evento de clique
        this.btn.addEventListener('click', () => this.processarPagamento());
    }

    calcular(valor) {
        let tempo = 0;
        let troco = 0;

        if (valor < 1.00) {
            return { erro: "Valor insuficiente (mínimo R$ 1,00)" };
        } else if (valor < 1.75) {
            tempo = 30;
            troco = valor - 1.00;
        } else if (valor < 3.00) {
            tempo = 60;
            troco = valor - 1.75;
        } else {
            tempo = 120;
            troco = valor - 3.00;
        }

        return { tempo, troco };
    }

    processarPagamento() {
        const valor = parseFloat(this.input.value);
        const resultado = this.calcular(valor);

        if (resultado.erro) {
            this.msgTempo.innerText = resultado.erro;
            this.msgTroco.innerText = "";
        } else {
            this.msgTempo.innerText = `Tempo: ${resultado.tempo} minutos`;
            this.msgTroco.innerText = resultado.troco > 0 
                ? `Troco: R$ ${resultado.troco.toFixed(2)}` 
                : "";
        }
    }
}

// Instancia a classe para rodar o projeto
const meuParquimetro = new Parquimetro();