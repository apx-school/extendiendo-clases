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

import products from "./products.json";

class ListaDeProductos extends ListaDeCosas {
  constructor(n: string) {
    super(n);
    this.cosas = products;
  }
  addProduct(product: Product): void {
    super.add(product);
  }
  getProduct(id: number): Product | undefined {
    return this.getCosas().find((product) => product.id === id);
  }
  removeProduct(id: number): void {
    this.cosas = this.cosas.filter((product) => product.id !== id);
  }
  getTotal(): number {
    return this.cosas.reduce((total, product) => total + product.price, 0);
  }
  getSortedByPrice(order: "asc" | "desc" = "asc") {
    return this.cosas.slice().sort((a, b) => {
      if (order === "asc") return a.price - b.price;
      return b.price - a.price;
    });
  }
}

export { ListaDeProductos, Product };
