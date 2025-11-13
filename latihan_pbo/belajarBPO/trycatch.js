class Animal {
    constructor(name) {
        this.name = name;
    }

    bersuara() {
        try {
            if (!this.name) {
                throw new Error("Nama hewan tidak tersedia!");
            }
            console.log(`${this.name} mengeluarkan suara.`);
        } catch (error) {
            console.error("Error di dalam method bersuara:", error.massage);
        }
    }
}

const kucing = new Animal("kucing");
kucing.bersuara();

const kosong = new Animal();
kosong.bersuara();