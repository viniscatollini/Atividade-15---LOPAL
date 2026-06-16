//Exercício 21

let notas = [7.5, 8, 6, 9.5];
for (let i = 0; i < notas.length; i++) {
if (notas[i] >= 6) {
console.log('aprovado');
} else {
console.log('reprovado');
}
}

//Exercício 22

let produtos = ["Pastel", "Suco", "Coxinha", "Chocolate"];
let produtoBuscado = "Coxinha";
let encontrado = false;
for (let i = 0; i < produtos.length; i++) {
if (produtos[i] === produtoBuscado) {
encontrado = true;
}
}
if (encontrado) {
console.log('produto encontrado');
} else {
console.log('produto não encontrado');
}

//Exercício 23

let notas = [7.5, 8, 6, 9.5];
let notabaixa = false;
for (let i = 0; i < notas.length; i++) {
if (notas[i] < 6) {
notabaixa = true;
}
}
if (notabaixa) {
console.log('existe nota baixa');
} else {
console.log('não existe nota baixa');
}

//Exercício 24 

const notas = [9, 5, 7, 8, 4, 7];
let contador = 0;

for (let i = 0; i < notas.length; i++) {
if (notas[i] >= 7) {
contador = contador + 1;
}
}
console.log("notas boas: " + contador);

//Exercício 25

let tarefas = [
"Falar bem do Mamprim",
"Falar bem do Eduardo",
"Falar bem do Thiago",
"Falar bem do Marcelo",
"Falar bem da Lidia"
];
console.log("===Lista original===");
for (let i = 0; i < tarefas.length; i++) {
console.log(tarefas[i]);
}
tarefas.push("Tomar água");
console.log("===Lista atualizada===");
for (let i = 0; i < tarefas.length; i++) {
  console.log(tarefas[i]);
}

//Desafio

let produtos = ["Pastel","Suco","Coxinha","Chocolate","Pão de Queijo"];
console.log("===Lista original===");
for (let i = 0; i < produtos.length; i++) {
console.log(produtos[i]);
}
produtos.push("Refrigerante");
let remover = produtos.shift();
produtos[1] = "Leite";
console.log("===Lista atualizada===");
for (let i = 0; i < produtos.length; i++) {
console.log(produtos[i]);
}
console.log("Quantidade de produtos: " + produtos.length);
letprodutoBuscado = "Coxinha";
let encontrado = false;
for (let i = 0; i < produtos.length; i++) {
if (produtos[i] === produtoBuscado) {
encontrado = true;
} 
}
if (encontrado) {
console.log('produto encontrado');
} else {
console.log('produto não encontrado');
}