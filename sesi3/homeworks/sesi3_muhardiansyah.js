//percobaan dengan for loop
let tinggi = 4;

for (let i = 1; i <= tinggi; i++) {
  let hasil = "";
  for (let j = 1; j <= i; j++) {
    hasil += "*";
  }
  console.log(hasil);
}

//percobaan dengan while loop
// let tinggi = 4;
// let i = 1;

// while (i <= tinggi) {
//     let hasil = "";
//     let j = 1;

//     while (j <= i) {
//         hasil += "*";
//         j++;
//     }

//     console.log(hasil);
//     i++;
// }

//percobaan dengan doo .. while loop
// let tinggi = 4;
// let i = 1;
// do {
//     let hasil ="";
//     let j = 1;

//     do {
//         hasil += "*";
//         j++;
//     } while (j <= i);

//     console.log(hasil);
//     i++;

// } while (i <= tinggi);

//percobaan dengan for each
// buat array [1, 2, 3, 4]

// let tinggi = 4;

// let baris = Array.from({ length: tinggi }, (_, i) => i + 1);

// baris.forEach(function (i) {
//     console.log("*".repeat(i));
// });
