// Fungsi untuk menghitung luas persegi
function hitungLuas(sisi) {
    return sisi * sisi;
}

// Fungsi untuk menghitung keliling persegi
function hitungKeliling(sisi) {
    return 4 * sisi;
}

// Fungsi utama untuk menampilkan hasil
function tampilkanPersegi(sisi) {
    console.log("============== persegi ==============");
    console.log("sisi   :", sisi);
    console.log("Luas persegi   :", hitungLuas(sisi));
    console.log("Keliling persegi   :", hitungKeliling(sisi));
    console.log("=========================/n");
}

// Pemanggilan fungsi
tampilkanPersegi(7);
tampilkanPersegi(23);