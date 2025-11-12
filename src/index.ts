import * as fs from "fs";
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
    const data = fs.readFileSync(__dirname + "/products.json", "utf8");
    const productos = JSON.parse(data);
    productos.forEach((producto: Product) => this.addProduct(producto));
  }
  addProduct(product: Product): void {
    if (!this.cosas.find((p) => p.id === product.id)) {
      this.cosas.push(product);
    }
  }
  getProduct(id: number): Product | undefined {
    return this.cosas.find((producto) => producto.id === id);
  }
  removeProduct(id: number): void {
    const indexProduct = this.cosas.findIndex((producto) => producto.id === id);
    if (indexProduct !== -1) {
      this.cosas.splice(indexProduct, 1);
    }
  }
  getSortedByPrice(order: string): Product[] {
    const productosOrdenados = [...this.cosas];
    if (order.toLowerCase() === "asc") {
      return productosOrdenados.sort((a, b) => a.price - b.price);
    } else if (order.toLowerCase() === "desc") {
      return productosOrdenados.sort((a, b) => b.price - a.price);
    } else {
      return productosOrdenados;
    }
  }
}

export { ListaDeProductos, Product };
