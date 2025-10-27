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

// en lugar de hacer import usaremos fs pra leer el archivo
import products from "./products.json";
//import * as fs from "fs"; 

class ListaDeProductos extends ListaDeCosas {
  constructor(name: string){
    super(name);

    // agregamos los productos a la lista
    const t = products.length;
    for(let i = 0; i<t; i++){
      this.addProduct(products[i]);
    }

  }

  addProduct(newProduct: Product): void{
    if(this.cosas.find(p => p.id === newProduct.id)){
      console.log("Este producto ya fue agregado a la lista");
      return;
    }else{
      this.cosas.push(newProduct);
    }
  }

  getProduct(pId: number): Product{
    return this.cosas.find(p => p.id === pId);
  }

  removeProduct(pId: number): void{
    // buscamos el producto dentro de la lista
    for(let i = 0; i<this.cosas.length; i++){
      if(this.cosas[i].id === pId){
        this.cosas.splice(i, 1);
        break
      }
    }
  }

  getSortedByPrice(order: "asc" | "desc"): Product[] {
  return this.cosas.sort((a, b) => {
    if(order === "asc"){
      return a.price - b.price;
    }else if(order === "desc"){
      return b.price - a.price;
    }else{
      console.log("Parametro invalido")
    }
  })
}

}

//console.log(products);


// Resultado -> ["Enero", "Febrero", "Abril", "Mayo"]

export { ListaDeProductos, Product };
