import { Component, inject, signal } from '@angular/core';
import { Producto } from '../producto';
import { ProductoService } from '../producto-service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  imports: [],
  selector: 'app-producto-lista',
  //styleUrl: './producto-lista.css',
  templateUrl: './producto-lista.html',
})
export class ProductoLista {
  productos = signal<Producto[]>([]);

  private productoService = inject(ProductoService);
  private enrutador = inject(Router);
  
  ngOnInit() {
    //cargar los productos
    this.obtenerProductos();
  }

  private obtenerProductos(): void {
    this.productoService.obtenerProductosLista().subscribe({
      next: (datos) => {
        console.log('Productos recibidos:', datos);
        this.productos.set(datos);
      },
      error: (error) => {
        console.error('Error al obtener los productos:', error);
      }
    });
  }

   editarProducto(idProducto: number){
    this.enrutador.navigate(['editar-producto', idProducto]);
  } 

  /*   eliminarProducto(idProducto: number){
    this.productoService.eliminarProducto(idProducto).subscribe({
      next: (datos) => this.obtenerProductos(),
      error: (error) => console.error(error)
    });
  } */

  eliminarProducto(idProducto: number){
    Swal.fire({
      title: '¿Estás seguro?',
      text: "Esta acción eliminará el producto de forma permanente.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.productoService.eliminarProducto(idProducto).subscribe({
          next: () => {
            Swal.fire(
              'Eliminado',
              'El producto ha sido eliminado.',
              'success'
            );
            this.obtenerProductos(); // Recargar la lista de productos después de eliminar
          },
          error: (error) => {
            console.error('Error al eliminar el producto:', error);
            Swal.fire(
              'Error',
              'Hubo un problema al eliminar el producto.',
              'error'
            );
          }
        });
      }
    });
  }   
  
}
