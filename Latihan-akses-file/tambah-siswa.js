const fs = require("fs");

const filepath = "siswa.json";
let daftar = [];

// cek apakah file sudah ada
if (fs.existsSync(filepath)) {
    const content = fs.readFileSync(filepath, "utf-8");
    daftar = JSON.parse(content);
}

// Data siswa baru
let siswaBaru1 = {
    nama: "Sunflower",
    kelas: "Web",
    nilai: [98, 77, 83],
};

// Data siswa baru
let siswaBaru2 = {
    nama: "Mangnolia",
    kelas: "web" ,
    nilai: [98, 77, 68],
};

// Tambahkan ke array
daftar.push(siswaBaru1);
daftar.push(siswaBaru2);

//Simpan kembali ke file
fs.writeFileSync(filepath, JSON.stringify(daftar, null, 2));
console.log("Data siswa berhasil di tambahkan ke siswa.json");