        // Classe base (abstração)
        class Veiculo {
        constructor(marca, ano) {
            this.marca = marca;
            this.ano = ano;
        }

        ligar() {
            return "Veículo ligado";
        }
        }

        // Classes herdeiras
        class Carro extends Veiculo {
        constructor(marca, ano, portas) {
            super(marca, ano);
            this.portas = portas;
        }
        }

        class Moto extends Veiculo {
        constructor(marca, ano, cilindradas) {
            super(marca, ano);
            this.cilindradas = cilindradas;
        }
        }

        // Instâncias de objetos
        const veiculo1 = new Carro("Toyota", 2022, 4);
        const veiculo2 = new Carro("Honda", 2020, 2);
        const veiculo3 = new Moto("Yamaha", 2021, 300);

        console.log("cars.js rodando");
        console.log(veiculo1);
        console.log(veiculo2);
        console.log(veiculo3);
        console.log(veiculo1.ligar());
