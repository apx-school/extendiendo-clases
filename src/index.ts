import cloneDeep from "lodash/cloneDeep";

import products from "./products.json";

class ListaDeCosas {
  name: string;
  cosas: any[] = [];
  constructor(name: string) {
    this.name = name;
  }
  add(nuevaCosa: any) {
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
  addProduct(product: Product): void {
    this.add(product);
  }
  constructor(name: string) {
    super(name);
    this.cosas = products;
  }
  getProduct(id: number): Product | undefined {
    return this.cosas.find((p) => p.id === id);
  }
  removeProduct(id: number): void {
    this.cosas = this.cosas.filter((p) => p.id !== id);
  }
  getSortedByPrice(order: "asc" | "desc"): Product[] {
    return this.cosas.sort((a, b) => {
      if (order === "asc") {
        return a.price - b.price;
      } else {
        return b.price - a.price;
      }
    });
  }
}
export { ListaDeProductos, Product };
