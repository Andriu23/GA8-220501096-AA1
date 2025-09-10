export class Producto {
    constructor(_id = "", producto = "", precio = 0, category = "", stock = 0) {
        this._id = _id;
        this.producto = producto;
        this.precio = precio;
        this.category = category;
        this.stock = stock;

    }
    _id: string;
    producto: string;
    precio: number;
    category: string;
    stock: number;
}
