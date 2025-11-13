// program untuk menghitung mundur hingga angka 1
function countDown(number) {
    // menampilkan number
    console.log(number);

    // mengurangi nilai number
    var newNumber = number - 1;

    // kondisi jika nomor masih diatas 10
    if (newNumber > 0) {
        countDown(newNumber);
    }
}

countDown(10);