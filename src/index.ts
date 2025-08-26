import { readFileSync } from "fs";
class ListaDeCosas {
  name: string;
  cosas: Product[] = [];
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
  constructor(nameListaproductos: string) {
    super(nameListaproductos);
    const listaDeProductos = readFileSync(
      __dirname + "/products.json",
      "utf-8"
    );
    const listaParseadaProductos = JSON.parse(listaDeProductos);
    listaParseadaProductos.forEach((product: Product) =>
      this.addProduct(product)
    );
  }
  addProduct(product: Product): void {
    const productoRepetido = this.cosas.some((p) => p.id === product.id);
    if (!productoRepetido) {
      this.cosas.push(product);
    } else {
      console.log(`El producto con id ${product.id} ya existe.`);
    }
  }

  getProduct(id: number): Product | undefined {
    const nameProducto = this.cosas.find((i) => i.id === id);
    if (nameProducto) {
      return nameProducto;
    } else {
      console.log(`El producto con id ${id} no existe.`);
      return undefined;
    }
  }

  removeProduct(id: number): void {
    this.cosas = this.cosas.filter((i) => i.id !== id);
  }
  getSortedByPrice(order: string): Product[] {
    const orden = order.toLowerCase();
    if (orden === "desc") {
      return this.cosas.sort((a, b) => b.price - a.price);
    } else if (orden === "asc") {
      return this.cosas.sort((a, b) => a.price - b.price);
    } else {
      return this.cosas;
    }
  }
}

export { ListaDeProductos, Product };
