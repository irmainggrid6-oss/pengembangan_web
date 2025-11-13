class Car{
    constructor(brand,factory) {
       this.carname = brand;
        this.factory = factory;
    }
    get _carname() {
        return this._carname;
     }
     set carname(x) {
        this._carname = x;
     }
     get factory() {
        return this._factory;
     }
     set factory(x) {
        this._factory = x;
     }
}

newcar = new Car('Pajero', 'Mitsubishi');
newcar._carname = 'Alpahard';
newcar.factory = 'Toyota';
console.log(newcar._carname);
console.log(newcar.factory);