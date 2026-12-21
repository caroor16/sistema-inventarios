import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Producto } from '../producto';
import { ProductoService } from '../producto-service';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  imports: [FormsModule],
  selector: 'app-editar-producto',
  templateUrl: './editar-producto.html',
})
export class EditarProducto {
  producto: Producto = new Producto();
  id!: number;

  private productoService = inject(ProductoService);
  private ruta = inject(ActivatedRoute);
  private cdr = inject(ChangeDetectorRef);
  private enrutador = inject(Router);

  ngOnInit() {
    this.id = this.ruta.snapshot.params['id'];
    this.productoService.obtenerProductoPorId(this.id).subscribe({
      next: (datos) => this.producto = datos,
      error: (errores: any) =>  console.log(errores),
      complete: () => this.cdr.detectChanges()
    });    
  }

 onSubmit() {
  Swal.fire({
      title: '¿Guardar cambios?',
      text: 'Se actualizará la información de este producto.',
      icon: 'question',
      background: '#212529',
      color: '#f8f9fa',
      showCancelButton: true,
      confirmButtonColor: '#a021c0',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Sí, guardar',
      cancelButtonText: 'Cancelar'
    }).then((resultado) => {
      if (resultado.isConfirmed) {
        this.guardarProducto();
      }
    });
  } 

  guardarProducto() {
    this.productoService.editarProducto(this.id, this.producto).subscribe({
      next: (datos) => {
        Swal.fire({
          title: '¡Actualizado!',
          text: 'El producto se editó correctamente.',
          icon: 'success',
          background: '#212529',
          color: '#f8f9fa',
          timer: 1500,
          showConfirmButton: false
        });
        this.irProductoLista();
      },
      error: (errores: any) => console.log(errores),
      complete: () => this.cdr.detectChanges()
    });
  }

  irProductoLista() {
    this.enrutador.navigate(['/productos']);
  }

  regresar() {
    Swal.fire({
      title: '¿Salir sin guardar?',
      text: 'Los cambios realizados no se guardarán.',
      icon: 'warning',
      background: '#212529',
      color: '#f8f9fa',
      showCancelButton: true,
      confirmButtonColor: '#dc3545',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Sí, salir',
      cancelButtonText: 'Seguir editando'
    }).then((resultado) => {
      if (resultado.isConfirmed) {
        this.irProductoLista();
      }
    });
  }
} 