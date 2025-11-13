// Nasi Goreng
console.log("Nasi Goreng");
let harga = [25.000, 22.000, 32.000];
console.log("Nilai awal:");
harga.forEach((n, i) => {
    console.log(`Nasi Goreng ${i + 1} : ${n}`);
})
console.log("");

// Menambahkan nilai diskon di push
harga.push("10%");
console.log("Setelah nilai ditambahkan 10 % (push):");
console.log(harga);
console.log("");

// Menambahkan nilai harga setelah diskon
let hargaTerakhir = harga.pop();
console.log("Setelah menambah diskon terakhir 100.000 (pop):", hargaTerakhir);
console.log("Nilai sekarang:", harga);
console.log("");