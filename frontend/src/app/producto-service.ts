import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Producto } from './producto';
import { Observable } from 'rxjs';

@Service()
export class ProductoService {
  private urlBase = 'http://localhost:8081/inventario-app/productos';
  private clienteHttp = inject(HttpClient);

  obtenerProductosLista(): Observable<Producto[]> {
    return this.clienteHttp.get<Producto[]>(this.urlBase);
  }

  agregarProducto(producto: Producto): Observable<object> {
    return this.clienteHttp.post(this.urlBase, producto);
  }

  obtenerProductoPorId(id: number): Observable<Producto> {
    return this.clienteHttp.get<Producto>(`${this.urlBase}/${id}`);
  }

  editarProducto(id: number, producto: Producto): Observable<object> {
    return this.clienteHttp.put(`${this.urlBase}/${id}`, producto);
  }

  eliminarProducto(id: number): Observable<object> {
    return this.clienteHttp.delete(`${this.urlBase}/${id}`);
  }
}