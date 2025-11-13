// parent class
class Car {
    constructor(merk, kecepatan) {
       this.merk = merk;
       this.kecepatan = kecepatan; 
    }
    infoMobil() {
        console.log(`Mobil ${this.merk} memiliki kecepatan ${this.kecepatan} km/jm.`);
    }
}

// child class
class SportsCar extends Car {
    constructor(merk, kecepatan, turbo) {
        super(merk, kecepatan);
        this.turbo = turbo;
    }
    infoSport() {
        let statusTurbo = this.Turbo ? "dengan turbo aktif" : "tanpa turbo";
        console.log(`Mobil sport ${this.merk} berkecepatan ${this.kecepatan} km/jm ${statusTurbo}.`);
    }
}

// Membuat objek dari class Car
const mobilBiasa = new Car("Toyota", 100);
mobilBiasa.infoMobil();

//Membuat objek dari class sportsCar
const mobilSport = new SportsCar("Ferrari", 250, true);
mobilSport.infoSport();