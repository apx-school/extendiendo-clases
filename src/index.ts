import fs from "fs";
import path from "path";
import { orderBy, remove } from "lodash";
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
    const filePath = path.join(__dirname, "products.json");
    const contenidoDelArchivo = fs.readFileSync(filePath).toString();
    const productosDelArchivo = JSON.parse(contenidoDelArchivo);

    productosDelArchivo.forEach((p) => {
      this.addProduct(p);
    });
  }

  addProduct(product: Product): void {
    // Implementación del método addProduct
    this.add(product);
  }

  getProduct(id: number): Product {
    // Implementación del método getProduct
    const cosas = this.getCosas();
    return cosas.find((cosa) => cosa.id === id);
  }

  removeProduct(id: number): void {
    // Implementación del método removeProduct
    remove(this.cosas, (c) => c.id === id);
  }

  getSortedByPrice(order: "asc" | "desc"): Product[] {
    // Implementación del método getSortedByPrice
    return orderBy(this.cosas, ["price"], [order]);
  }
}

export { ListaDeProductos, Product };
