// simulasi dengan komputasi berat
function getGreeting(){
    var x = 0
    for (i=0; i<1000000000; i++){
        x += i
    }
    return "selamat pagi"
}

function say(callback) {
    var greeting = callback()
    return function(name){
        console.log(greeting, name)
    }
}

var user = ['Faud', 'Hasan', 'Ismi', 'Budi', 'Azhar']
var sayGretting = say(getGreeting)

user.map(function(user) {
    return sayGretting(user)
})