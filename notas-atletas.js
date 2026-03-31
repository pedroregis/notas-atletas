class Atleta {
    constructor(nome, notas) {
        this.nome = nome;
        this.notas = notas;
    }
    calcularMedia() {
        let notasOrdenadas = this.notas.sort(function(a, b) {
            return a - b;
        });
        let notasValidas = notasOrdenadas.slice(1, 4);
        let soma = notasValidas.reduce(function(acc, nota) {
            return acc + nota;
        }, 0);
        return soma / notasValidas.length;
    }
}

let atletas = [
 {
   nome: "Cesar Abascal",
   notas: [10, 9.34, 8.42, 10, 7.88]
 },
 {
   nome: "Fernando Puntel",
   notas:  [8, 10, 10, 7, 9.33]
 },
 {
   nome: "Daiane Jelinsky",
   notas: [7, 10, 9.5, 9.5, 8]
 },
 {
   nome: "Bruno Castro",
   notas: [10, 10, 10, 9, 9.5]
 }
];

atletas.forEach(function(atletaData) {
    let atleta = new Atleta(atletaData.nome, atletaData.notas);
    let notasOrdenadas = atleta.notas.sort(function(a, b) { return a - b; });
    let media = atleta.calcularMedia();
    let mediaStr = media.toString().replace('.', ',');
    console.log("Atleta: " + atleta.nome);
    console.log("Notas Obtidas: " + notasOrdenadas.join(','));
    console.log("Média Válida: " + mediaStr);
    console.log("");
});


