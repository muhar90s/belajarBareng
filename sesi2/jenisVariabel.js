// Jenis Variabel Let, const, var

// 1. Reassign = pengugas kembali

let ReassignLet = "Ridhwan Let"
var ReassignVar = "Ridhwan Var"
const ReassignConst = "Ridhwan Const"

console.log(ReassignLet)
console.log(ReassignVar)
console.log(ReassignConst)

// di re assign nilai variabelnya

ReassignLet = "Ridhwan Let New"
ReassignVar = "Ridhwan Var New"
ReassignConst = "Ridhwan Const New"


console.log(ReassignLet)
console.log(ReassignVar)
console.log(ReassignConst)

// 2. Re declare = pen dekrelasi ulang

// let RedeclareLet = "Ridhwan Let"
// var RedeclareVar = "Ridhwan Var"
// const RedeclareConst = "Ridhwan Const"

// let RedeclareLet = "new Let"
// var RedeclareVar = "new Var"
// const RedeclareConst = "new Const"

// console.log(RedeclareLet)
// console.log(RedeclareVar)
// console.log(RedeclareConst)

// 2. Scope

// var


export function variabel() {
    if (true) {
        var nama = "Digital Skola"
    }
    console.log(nama)

}

// Manggil Fungsi
variabel()

// let

if (true) {
    let kelas = "QA Engineer"
    kelas = "SDET"
    console.log(kelas)


}


// const

if (true) {
    const umur = "30 tahun"
    umur = "29 Tahun"
    console.log(umur)
}


