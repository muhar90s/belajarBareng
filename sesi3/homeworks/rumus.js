export function kalkulator(angka1, angka2, operator) {
  let hasil;

  switch (operator) {
    case "+":
      hasil = angka1 + angka2;
      break;
    case "-":
      hasil = angka1 - angka2;
      break;
    case "*":
      hasil = angka1 * angka2;
      break;
    case "/":
      hasil = angka2 !== 0 ? angka1 / angka2 : "Error: tidak bisa dibagi 0";
      break;
    default:
      return "Operator tidak valid!";
  }
  return hasil;
}
