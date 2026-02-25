// Jenis Loop: For Loop, While Loop, Do While, For Each

// 1. Loop

for (let i = 0; i < 5; i++) {
  // Script register
  // 1. Isi email
  // 2. Isi Password
  // 3. Click button submit
  console.log("Register Orang ke " + i);
}

// Misal kita mau belanja sesuai kebutuhan kita sesuai dengan list cateten kita yang udah kita buat
let barang = ["Tas", "buku", "celana", "spidol", "hp"]; // Array
console.log(barang.length); // berapa jumlah datanya? 4 barang
let panjangArray = barang.length;
for (let i = 0; i <= panjangArray - 1; i++) {
  console.log(barang[i]);
}

// 2. While Loop

let whileLoop = 0;
while (whileLoop < 5) {
  console.log(whileLoop);
  whileLoop++;
}

// Misal kita mau menukarkan coin kita dengan piring cantik ketika coin kita udah 1000
let coin = 1000;
let i = 0;
while (i < coin) {
  i += 100;
  // console.log(i)
  if (i == coin) {
    console.log("Koin anda " + i + ", Silahkan lakukan penukaran hadiah!");
  } else {
    console.log("maaf koin belum cukup, koin anda " + i);
  }
}

// 3. Do While

let doWhile = 1;
do {
  console.log(doWhile);
  doWhile++;
} while (doWhile < 2);

// Simulasi PIN ATM
let y = 0;
do {
  console.log(y);
  i++;
} while (y < 1);

import readlineSync from "readline-sync";

let correctPIN = "1234";
let inputPIN;

do {
  inputPIN = readlineSync.question("Masukkan PIN Anda: ");

  if (inputPIN !== correctPIN) {
    console.log("PIN salah. Coba lagi.\n");
  } else {
    console.log("PIN benar. Akses diterima.");
  }
} while (inputPIN !== correctPIN);

// 4. ForEach

let namaBuah = ["apel", "Semangka", "melon", "anggur", "kiwi"];

namaBuah.forEach(function (buah) {
  console.log(buah);
});

// demo array.cy.js
