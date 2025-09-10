import { Component, OnInit } from '@angular/core';
import { ProductoService } from '../../services/producto';
import { NgForm } from '@angular/forms';
import { Producto } from '../../models/producto';

declare var M: any;

@Component({
  selector: 'app-productos',
  standalone: false,
  templateUrl: './productos.html',
  styleUrl: './productos.css',
  providers: [ProductoService]
})
export class Productos implements OnInit {

  constructor(public productoService: ProductoService) { }

  ngOnInit(): void {

  }

  agregarProducto(form?: NgForm) {
    this.productoService.postProducto(form?.value)
      .subscribe(res => {
        this.resetForm(form);
        M.toast({ html: 'Producto Registrado' });
      });
  }
  resetForm(form?: NgForm) {
    if (form) {
      form.reset();
      this.productoService.selectedProducto = new Producto();
    }
  }
}
