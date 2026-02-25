// Jenis Exception Handling: Try Catch, Try Catch Finally, Throw Statement

const { error } = require("console");

// 1. Tanpa Try Catch

let data = [1, 2, 3];

console.log(data[5].toString); // convert from integer into string

// dengan Try Catch

try {
  console.log(data[5].toString());
} catch (error) {
  console.log("Error : " + error);
}

// 2. Try Catch Finally

try {
  console.log(data[7].toString());
} catch (error) {
  console.log("Error: " + error);
} finally {
  console.log("Blok finally selalu dijalankan, apapun yang terjadi.");
}

// 3. Throw Statement

let a = 10;
let b = 0;

try {
  if (b === 0) {
    throw new Error("Pembagian dengan nol tidak diperbolehkan ya!");
  }
  console.log("Hasil:", a / b);
} catch (error) {
  console.log("Terjadi error:", error.message);
}

// demo-playwright
