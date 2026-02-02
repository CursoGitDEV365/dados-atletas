class Atletas{
    constructor (nome, notas, peso, idade, altura){
        this.nome = nome;
        this.notas = notas;
        this.peso = peso;
        this.idade = idade;
        this.altura = altura;
    }
    chamarNome(nome){
        return `Atleta: ${this.nome}`;
    }
    notasObtidas(notas){
        return `Notas Obtidas: ${this.notas.join(", ")}`
    }
    // não pode ter a maior nem a menor
    obterMedia(notas){
        let maior = 1;
        let menor = 10;
        let media = 0;
        for (let i = 0; i < this.notas.length; i++ ){
            if(this.notas[i] < menor){
                menor = this.notas[i]
            }
            if(this.notas[i]> maior){
                maior = this.notas[i]
            }
        }
        this.notas.forEach(function(nota){
            media = media + nota;
        })
        return media - maior - menor / this.notas.length - 2;

    }
    calculaCategoria(idade){
        if (this.idade >= 9 && this.idade <= 11 ){
            return "Categoria: Infatil";
        }
        if (this.idade >= 12 && this.idade <= 13 ){
            return "Categoria: Juvenil";
        }
        if (this.idade >= 14 && this.idade <= 15 ){
            return "Categoria: Intermediário";
        }
        if (this.idade >= 16 && this.idade <= 30 ){
            return "Categoria: Adulto";  
        }
        else{
            return "Sem categoria: demais idades";
        }
    }
    calculaIMC(peso, altura){
        return `IMC: ${this.peso/ (this.altura * this.altura)}`;
    }
    obtemIdadeAtleta(idade){
        return `Idade: ${this.idade}`
    }
    obtemPesoAtleta(peso){
        return `Peso: ${this.peso}`

    }

}

//entrada
let atletas = [
 {
   nome: "Cesar Abascal",
   notas: [10, 9.34, 8.42, 10, 7.88],
   peso: 78,
   idade: 25,
   altura: 1.80
 },
 {
   nome: "Fernando Puntel",
   notas: [8, 10, 10, 7, 9.33],
   peso: 82,
   idade: 27,
   altura: 1.75
 },
 {
   nome: "Daiane Jelinsky",
   notas: [7, 10, 9.5, 9.5, 8],
   peso: 65,
   idade: 23,
   altura: 1.68
 },
 {
   nome: "Bruno Castro",
   notas: [10, 10, 10, 9, 9.5],
   peso: 90,
   idade: 29,
   altura: 1.85
 }
];


atletas.forEach(function(dados){
    let atleta = new Atletas(dados.nome, dados.notas, dados.peso, dados.altura, dados.idade);

    console.log(atleta.chamarNome());
    console.log(atleta.obterMedia());
    console.log(atleta.notasObtidas());
    console.log(atleta.calculaCategoria());
    console.log(atleta.calculaIMC());
    console.log(atleta.obtemIdadeAtleta());
    console.log(atleta.obtemPesoAtleta());
    console.log("")
})

//obs: pedia as vezes duas funções para calcular e outra para mostrar, não vi necessidade, deixei o código assim para ficar mais compacto
