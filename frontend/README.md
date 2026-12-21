# Sistema de Inventarios - Frontend (Angular)

Aplicación web desarrollada en **Angular** para la gestión de inventario con operaciones CRUD completas (Crear, Leer, Actualizar y Eliminar), conectada mediante peticiones HTTP a una API REST construida con **Spring Boot** y **MySQL**.

## Funcionalidades

- **Listado de productos:** Visualización en tabla conectada en tiempo real al backend.
- **Alta de productos:** Formulario para registrar nuevos productos con descripción, precio y existencia.
- **Edición de productos:** Carga automática de datos por ID y actualización en base de datos.
- **Eliminación de productos:** Borrado directo con refresco inmediato de la tabla.
- **Alertas y confirmaciones:** Modales interactivos con **SweetAlert2** (estilo oscuro) para confirmar eliminaciones, guardado de cambios y salida sin guardar.
- **Navegación SPA:** Enrutamiento fluido sin recargar la página mediante Angular Router.

## Tecnologías utilizadas

- **Angular** (Standalone Components, Signals, Router, HttpClient, FormsModule)
- **TypeScript**
- **HTML5 / CSS3**
- **Bootstrap**
- **SweetAlert2**

## Estructura principal

```text
src/app/
├── agregar-producto/      # Formulario para dar de alta productos
├── editar-producto/       # Formulario para modificar productos existentes
├── producto-lista/        # Tabla principal y acciones de editar/eliminar
├── app.config.ts          # Providers globales (Router y HttpClient)
├── app.routes.ts          # Definición de rutas de la aplicación
├── producto.ts            # Modelo de datos del producto
└── producto-service.ts    # Servicio de comunicación con la API REST
