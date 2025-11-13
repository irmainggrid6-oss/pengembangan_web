// 1. Buat file dengan nama arrayBelanja.js. (Ini adalah isi dari file tersebut)

// 2. Buat array berisi objek nama dan harga sepatu.
const daftarSepatu = [
    { nama: "New Balance NB530", harga: 390000 },
    { nama: "Nike Vomero 5", harga: 350000 },
    { nama: "Adidas Samba", harga: 180000 },
    { nama: "Onitsuka Tiger Mexico", harga: 420000 }
];

// Asumsi: Nilai pembayaran tunai
const pembayaran = 1200000; 

// Asumsi: Persentase diskon diambil dari output yang diharapkan (Diskon = 15%)
const persentaseDiskon = 0.15; // 15%

// --- FUNGSI PERHITUNGAN ---

// Hitung total harga belanja
let totalBelanja = 0;
daftarSepatu.forEach(item => {
    totalBelanja += item.harga;
});

// 5. Hitung diskon dan total setelah diskon.
const nilaiDiskon = totalBelanja * persentaseDiskon;
const totalSetelahDiskon = totalBelanja - nilaiDiskon;

// 6. Hitung kembalian
const kembalian = pembayaran - totalSetelahDiskon;

// --- FUNGSI TAMPILAN (FORMATTING) ---

// Fungsi untuk format angka ke dalam Rupiah
function formatRupiah(angka) {
    const formatter = new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    });
    return formatter.format(angka).replace('IDR', 'Rp');
}

// 7. Tampilkan semua output.

console.log("===== Rincian Belanja Sepatu =====");

// 3. Tampilkan daftar barang
daftarSepatu.forEach((item, index) => {
    // Tampilkan urutan (index + 1), nama, dan harga
    console.log(`${index + 1}. ${item.nama} - ${formatRupiah(item.harga)}`);
});

console.log("----------------------------------");

// Tampilkan hasil perhitungan
console.log(`Total Belanja = ${formatRupiah(totalBelanja)}`);

// 4. Tentukan persentase diskon bertingkat. (Dalam contoh ini: 15%)
console.log(`Diskon = ${persentaseDiskon * 100}%`); 

console.log(`Total Setelah Diskon = ${formatRupiah(totalSetelahDiskon)}`);
console.log(`Pembayaran = ${formatRupiah(pembayaran)}`);

// Tampilkan kembalian
console.log(`Kembalian = ${formatRupiah(kembalian)}`);