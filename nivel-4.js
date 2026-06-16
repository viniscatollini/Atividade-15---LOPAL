//Exercício 16

const numeros = [1, 2, 3, 4, 5];
let soma = 0;
for (let i = 0; i < numeros.length; i++){
soma = soma + numeros[i];
}
console.log('A soma é: ' + soma);

//Exercício 17
const notas = [7.5, 8, 6, 9.5];
let soma = 0;

for (let i = 0; i < notas.length; i++) {
soma = soma + notas[i];
}
const media = soma / notas.length;
console.log('A média é: ' + media);

//Exercício 18

const numeros = [1, 2, 3, 4, 5];
let maior = numeros[0];
for (let i = 1; i < numeros.length; i++) {
if (numeros[i] > maior) {
maior = numeros[i];
}
}
console.log('O maior número é: ' + maior);

//Exercício 19

const numeros = [17, 23, 5, 42, 9];
let menor = numeros[0];
for (let i = 1; i < numeros.length; i++) {
if (numeros[i] < menor) {
menor = numeros[i];
}
}
console.log('O menor número é: ' + menor);

//Exercício 20

const numeros = [4,7,12,9,6,3,20,15];
let contador = 0;
for (let i = 0; i < numeros.length; i++) {
if (numeros[i] % 2 === 0) {
contador++;
}
}
console.log('a quantidade de números pares é: ' + contador);