import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Producto } from '../producto';
import { ProductoService } from '../producto-service';
import { Router } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-agregar-producto', 
  templateUrl: './agregar-producto.html',
})
export class AgregarProducto {
  producto: Producto = new Producto();

  private productoService = inject(ProductoService);
  private enrutador = inject(Router);

  onSubmit() {
    this.guardarProducto();
  }
  
  guardarProducto() {
    this.productoService.agregarProducto(this.producto).subscribe({
      next: (datos) => {
        this.irListaProductos();
      },
      error: (error: any) => console.log(error),
    });
  }
  
  irListaProductos() {
    this.enrutador.navigate(['/productos']);
  }
}

