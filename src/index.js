"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = exports.ListaDeProductos = void 0;
var ListaDeCosas = /** @class */ (function () {
    function ListaDeCosas(name) {
        this.cosas = [];
        // nombre de esta lista
        this.name = name;
    }
    ListaDeCosas.prototype.add = function (nuevaCosa) {
        this.cosas.push(nuevaCosa);
    };
    ListaDeCosas.prototype.getCosas = function () {
        return this.cosas;
    };
    return ListaDeCosas;
}());
var Product = /** @class */ (function () {
    function Product(name, price, id) {
        this.name = name;
        this.price = price;
        this.id = id;
    }
    return Product;
}());
exports.Product = Product;
var ListaDeProductos = /** @class */ (function (_super) {
    __extends(ListaDeProductos, _super);
    function ListaDeProductos(name) {
        return _super.call(this, name) || this;
    }
    ListaDeProductos.prototype.addProduct = function (product) {
        if (this.cosas.find(function (cosa) { return cosa == product; })) {
            this.cosas.push(product);
        }
    };
    return ListaDeProductos;
}(ListaDeCosas));
exports.ListaDeProductos = ListaDeProductos;
function main() {
    var producto1 = new Product("Manzana", 5000, 234);
    var lista1 = new ListaDeProductos("Lista Frutas");
    lista1.addProduct(producto1);
    console.log(lista1);
}
main();
