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
  products.forEach((product) => this.addProduct(product));
}
  addProduct(product: Product): void {
    const yaExiste = this.getCosas().some(
      (cosa: Product) => cosa.id === product.id
    );

    if (yaExiste) {
      throw new Error(`Ya existe un producto con id ${product.id}`);
    }

    super.add(product);
  }

  removeProduct(id: number): void {
  const indice = this.getCosas().findIndex(
    (product: Product) => product.id === id
  );

  if (indice !== -1) {
    this.getCosas().splice(indice, 1);
  }
}
     
  getProduct(id: number): Product {
  return this.getCosas().find((product: Product) => product.id === id);
}

getSortedByPrice(order: string): Product[] {
  const multiplier = order === "desc" ? -1 : 1;

  return this.getCosas()
    .slice()
    .sort(
      (a: Product, b: Product) => multiplier * (a.price - b.price)
    );
}

}

export { ListaDeProductos, Product };
