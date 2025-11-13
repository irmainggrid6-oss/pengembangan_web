// simulasi untuk komputasi berat
function getGreeting(){
    var x = 0
    for (i=0; i<1000000000; i++){
        x +=i
    }
    return "selamat pagi"
}

function say(callback, name) {
    var greeting = callback()
    console.log(greeting, name)
}

var user = ['Faud', 'Hasan', 'Ismi', 'Budi', 'Azhar']

user.map(function(user) {
    return say(getGreeting, user)
})