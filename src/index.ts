import products from "./products.json";
import * as fs from "fs";
import remove from "lodash/remove";
import orderBy from "lodash/orderBy";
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
    const datosDeProductos = fs
      .readFileSync(__dirname + "/products.json")
      .toString();

    const productosDelArchivo = JSON.parse(datosDeProductos);
    productosDelArchivo.forEach((p) => {
      this.addProduct(p);
    });
  }
  // Lógica adicional para leer products.json y agregar productos usando addProduct
  // ...
  addProduct(product: Product): void {
    this.add(product);
  }

  getProduct(id: number): Product {
    const cosas = this.getCosas();
    return cosas.find((cosas) => cosas.id == id);
  }

  removeProduct(id: number): void {
    remove(this.cosas, (c) => c.id == id);
  }

  getSortedByPrice(order: "asc" | "desc"): Product[] {
    const listaOrdenada = orderBy(this.cosas, "price", order);
    return listaOrdenada;
  }
}
export { ListaDeProductos, Product };
