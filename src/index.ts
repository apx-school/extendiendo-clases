import products from "./products.json"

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
  constructor(name:string){
    super(name);
    const literalProducts = JSON.parse(JSON.stringify(products));
    literalProducts.forEach(p => this.addProduct(p));
    //const mappedProducts = products.map(p => new Product(p.name,p.price,p.id));
    //mappedProducts.forEach(p => this.addProduct(p));
  }

  addProduct(product: Product):void{
    const existe = this.getCosas().some(p  => p.id === product.id);
    if (!existe) this.add(product); else console.log("ya existe el prod con esa id");
  }

  getProduct(id:number): Product{
    return this.getCosas().find(p  => p.id === id);
  }

  removeProduct(id:number):void{
    const prods = this.getCosas();
    const ind = prods.findIndex(p  => p.id === id);
    if (ind !== -1) prods.splice(ind, 1); else console.log("no existe el prod con esa id");
  }

  getSortedByPrice(order: string): Product[]{ //podria usar orderby de lodash.
      return this.getCosas().sort((a,b) => (order === "desc")? (b.price-a.price) : (a.price - b.price));
  } //contempla la especificacion de desc, y asume q sino es asc. si se ingresa algo fuera de eso, igual lo ordena x asc.
}

export { ListaDeProductos, Product };
