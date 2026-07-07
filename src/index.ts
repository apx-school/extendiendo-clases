import products from "./products.json";

class ListaDeCosas {
  name: string;
  cosas: any[] = [];
  constructor(name: string) {
    // nombre de esta lista
    this.name = name;
  }
  add(nuevaCosa) {
    this.cosas.push(nuevaCosa);
  }
  getCosas() {
    return this.cosas;
  }
}

class Product {
  name: string;
  price: number;
  id: number;
  constructor(name: string, price: number, id: number) {
    this.name = name;
    this.price = price;
    this.id = id;
  }
}

class ListaDeProductos extends ListaDeCosas {

    constructor(name: string) {
        super(name);

        for (const p of products) {
    this.addProduct(p);
}
    }

    addProduct(product: Product): void {

        const existe = this.cosas.find(
            (p: Product) => p.id === product.id
        );

        if (!existe) {
            this.add(product);
        }
    }

    getProduct(id: number): Product {

        return this.cosas.find(
            (p: Product) => p.id === id
        );

    }

    removeProduct(id: number): void {

        this.cosas = this.cosas.filter(
            (p: Product) => p.id !== id
        );

    }

    getSortedByPrice(order: string): Product[] {

        const copia = [...this.cosas];

        copia.sort((a: Product, b: Product) => {

            if (order === "asc") {
                return a.price - b.price;
            } else {
                return b.price - a.price;
            }

        });

        return copia;

    }

}

export { ListaDeProductos, Product };
