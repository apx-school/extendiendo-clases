import products from "./products.json";
import { orderBy } from "lodash";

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
  constructor(name: string, importedProducts = products) {
    super(name);
    for (let i = 0; i < importedProducts.length; i++) {
      this.addProduct(importedProducts[i]);
    }
  }

  addProduct(product: Product): void {
    const encontrado = this.cosas.find((cosa) => cosa.id == product.id);
    if (!encontrado) {
      this.cosas.push(product);
    }
  }

  getProduct(id: number): Product | null {
    const encontrado = this.cosas.find((cosa) => cosa.id == id);
    if (encontrado) {
      return encontrado;
    } else {
      console.error("Product not found");
      return null;
    }
  }
  removeProduct(id: number): void {
    this.cosas = this.cosas.filter((cosa) => cosa.id !== id);
  }
  getSortedByPrice(order: "asc" | "desc"): Product[] {
    return orderBy(this.cosas, ["price"], [order]); // Se utiliza un método de lodash
    /* 
    OPCION 2
    const sortedProducts = this.cosas.slice().sort((a, b) => {
      return order === "desc" ? b.price - a.price : a.price - b.price;
    });
    return sortedProducts;*/
  }
}

export { ListaDeProductos, Product };
