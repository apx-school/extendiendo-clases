import products from "./products.json";

/* =========================
   CLASE BASE
========================= */

class ListaDeCosas {
  name: string;
  public cosas: any[];


  constructor(name: string) {
    this.name = name;
    this.cosas = [];
  }

  add(nuevaCosa: any) {
    this.cosas.push(nuevaCosa);
  }

  getCosas() {
    return this.cosas;
  }
}

/* =========================
   PRODUCT
========================= */

class Product {
  id: number;
  name: string;
  price: number;

  constructor(id: number, name: string, price: number) {
    this.id = id;
    this.name = name;
    this.price = price;
  }
}

/* =========================
   LISTA DE PRODUCTOS
========================= */

class ListaDeProductos extends ListaDeCosas {
  constructor(name: string) {
    super(name);

    // cargar products.json
    products.forEach((p) => {
      this.addProduct(p);
    });
  }

  addProduct(product: Product): void {
    const existe = this.cosas.find((p) => p.id === product.id);
    if (!existe) {
      this.cosas.push(product);
    }
  }

  getProduct(id: number): Product {
    return this.cosas.find((p) => p.id === id);
  }

  removeProduct(id: number): void {
    this.cosas = this.cosas.filter((p) => p.id !== id);
  }

  getSortedByPrice(order: string): Product[] {
    const copia = [...this.cosas];
    return copia.sort((a, b) =>
      order === "asc" ? a.price - b.price : b.price - a.price
    );
  }
}

/* =========================
   EXPORTS
========================= */

export { ListaDeProductos, Product };


