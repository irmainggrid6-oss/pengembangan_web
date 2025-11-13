function cekLogin(user) {
    try {
        if (user) {
            console.log("Login berhasil");
        } else {
            throw new Error("User tidak ditemukan ");
    }
} catch (Error) {
  console.error("Terjadi Kesalahan: ", error.message);
}
}
cekLogin("irma");
