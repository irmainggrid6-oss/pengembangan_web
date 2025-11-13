// Method
class person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    // method
    say() {
        return "Hello, my name is " + this.name + " and I am " + this.age + " years onload.";
    }
}

var person1 = new person("Alice", 30);
console.log(person1.say());