// Jenis Condition Statment: if, if else, if else if else

// 1. if

let number = 1;
if (number > 5) {
  console.log("ini bernilai true!");
}

// 2. if else

let numbers = -1;
if (numbers > 0) {
  console.log("ini angka positif!");
} else {
  console.log("ini angka negatif");
}

// Nilai Murid
import readlineSync from "readline-sync";

let kkm = 75;
let inputNilai = "";

inputNilai = readlineSync.question("Masukkan Nilai Anda: ");

if (inputNilai >= kkm) {
  console.log("Selamat, kamu lulus!");
} else {
  console.log("Maaf anda harus remedial");
}

// Cypress for demo nilaiUjian.cy.js

// 3. If else if else

let score = 12;
if (score >= 85) {
  console.log("Nilai kamu A!");
} else if (score > 75) {
  console.log("Nilai kamu B!");
} else if (score > 65) {
  console.log("Nilai kamu C!");
} else {
  console.log("Kamu remedial!");
}

// Cypress for demo nilaiUjian.cy.js
