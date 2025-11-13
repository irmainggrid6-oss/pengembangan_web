function HitungLingkaran(radius) {
    var PI =22/7
    function luas (r) {return PI * r * r}
    function keliling (r) {return 2 * PI * r} 
    console.log("Luas:", luas(radius))
    console.log("keliling:",keliling(radius))
}

HitungLingkaran(7)