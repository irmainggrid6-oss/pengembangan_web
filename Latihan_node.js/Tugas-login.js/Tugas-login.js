function verifikasiLogin(username, password) {
    try {
 if(typeof username ! String || typeof password !="string"); {
 throw new Error("username dan password harus berupa teks");
    } else if(username === "admin" && password === "12345");{
    console.log ("login berhasil")
    } else }
    console.log("username atau password salah");
}

 catch (error) {
console.error ("terjadi kesalahan; $(error, massenge");
}