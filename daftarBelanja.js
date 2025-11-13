// arrayDaftarBelanja.js

// Membuat array daftar belanja
let daftarBelanja = ["Beras", "Buah", "Gula", "Sayur", "Telur"];

// Menampilkan judul
console.log("Daftar Belanja Ibu Lily :");

// Menampilkan isi array menggunakan perulangan for
for (let i = 0; i < daftarBelanja.length; i++) {
  console.log(`${i + 1}. ${daftarBelanja[i]}`);
}