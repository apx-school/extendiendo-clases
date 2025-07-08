import path from 'path';
import fs from 'fs';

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
  constructor(n: string) {
    super(n);

    const filePath = path.join(__dirname, 'products.json');
    const transform = fs.readFileSync(filePath, 'utf-8');
    const products = JSON.parse(transform);

   products.forEach(product => this.addProduct(product));
  }

  addProduct(product: Product): void {
    for (const existingProduct of this.cosas) {
      if (existingProduct.id === product.id) {
        throw new Error(`El producto con ID ${product.id} ya existe.`);
      }
    }
    this.cosas.push(product);
  }

  getProduct(id: number): Product {
    return this.cosas.find(product => product.id === id);
  }

  removeProduct(id: number): void {
    const index = this.cosas.findIndex(product => product.id === id);
    
    if (index === -1) {
      throw new Error(`Producto con ID ${id} no encontrado para eliminar.`)
    }
     this.cosas.splice(index, 1);
  }

  getSortedByPrice(order: string): Product[] {
    if (order === 'asc' || order === 'ascendente') {
    return this.cosas.slice().sort((a, b) => b.price - a.price);
  } else if (order === 'desc' || order === 'descendente') {
    return this.cosas.slice().sort((a, b) => a.price - b.price);
  } else {
    throw new Error(`Orden '${order}' no válida.`);
  }
  }
}

export { ListaDeProductos, Product };
