package gm.inventarios.controlador;

import gm.inventarios.excepcion.RecursoNoEncontradoExcepcion;
import gm.inventarios.modelo.Producto;
import gm.inventarios.servicio.ProductoServicio;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("inventario-app") //http://localhost:8080/inventario-app
@CrossOrigin(value = "http://localhost:4200") // puerto por default de Angular
public class ProductoControlador {
    private static final Logger Logger = LoggerFactory.getLogger(ProductoControlador.class);

    @Autowired
    private ProductoServicio productoService;

    @GetMapping("/productos") //http://localhost:8080/inventario-app/productos
    public List<Producto> obtenerProductos() {
        List<Producto> productos = this.productoService.listarProductos();
        productos.forEach(producto -> Logger.info(producto.toString()));
        return productos;
    }

    @PostMapping("/productos")
    public Producto agregarproducto(@RequestBody Producto producto) {
        Logger.info("Producto a agregar: " + producto);
        return this.productoService.guardarProducto(producto);
    }

    @GetMapping("/productos/{id}")
    public ResponseEntity<Producto> obtenerProductoPorId(
            @PathVariable int id) {
        Producto producto = this.productoService.buscarProductoPorId(id);
        if(producto != null){
            return ResponseEntity.ok(producto);
        } else{
        throw new RecursoNoEncontradoExcepcion("No existe el producto con el id: " + id);
        }
                }

    @PutMapping("/productos/{id}") //permite modificar un producto existente
    public ResponseEntity<Producto> actualizarProductoPorId(
            @PathVariable int id,
            @RequestBody Producto productoRecibidfo
    ){
        Producto producto = this.productoService.buscarProductoPorId(id);
        producto.setDescripcion(productoRecibidfo.getDescripcion());
        producto.setPrecio(productoRecibidfo.getPrecio());
        producto.setExistencia(productoRecibidfo.getExistencia());
        // guardamos la informacion
        this.productoService.guardarProducto(producto);
        return ResponseEntity.ok(producto);
    }

    @DeleteMapping("/productos/{id}")
    public ResponseEntity<Map<String, Boolean>> eliminarProductoPorId(@PathVariable int id) {
        Producto producto = this.productoService.buscarProductoPorId(id);
        if(producto == null){
            throw new RecursoNoEncontradoExcepcion("No se encontro el id: " + id);
        }
        this.productoService.eliminarProducto(producto.getIdProducto());
        Map<String, Boolean> respuesta = new HashMap<>();
        respuesta.put("eliminado", Boolean.TRUE);
        return ResponseEntity.ok(respuesta);
    }

}
