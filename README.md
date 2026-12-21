# Sistema de Inventarios - Full-Stack

Aplicación web de gestión de inventarios con operaciones CRUD completas (Crear, Leer, Actualizar y Eliminar), desarrollada con **Spring Boot** en el backend, **Angular** en el frontend y **MySQL** como base de datos.

## Estructura del repositorio

```text
sistema-inventarios/
├── backend/     # API REST con Spring Boot, JPA/Hibernate y MySQL (puerto 8081)
└── frontend/    # Interfaz web en Angular con Bootstrap y SweetAlert2 (puerto 4200)
```

## Funcionalidades

- Listado de productos conectado en tiempo real a la base de datos.
- Alta de productos (descripción, precio y existencia).
- Edición de productos cargando sus datos por ID.
- Eliminación de productos con actualización inmediata de la vista.
- Confirmaciones y alertas interactivas con **SweetAlert2** (tema oscuro) al eliminar, guardar cambios o salir sin guardar.

## Tecnologías

- **Backend:** Java, Spring Boot, Spring Data JPA, Hibernate, Maven, MySQL.
- **Frontend:** Angular (Standalone Components, Router, HttpClient, FormsModule), TypeScript, Bootstrap, SweetAlert2.

## Endpoints de la API

URL base: `http://localhost:8081/inventario-app`

| Método | Ruta | Descripción |
| :--- | :--- | :--- |
| `GET` | `/productos` | Lista todos los productos |
| `GET` | `/productos/{id}` | Obtiene un producto por su ID |
| `POST` | `/productos` | Crea un nuevo producto |
| `PUT` | `/productos/{id}` | Actualiza un producto existente |
| `DELETE` | `/productos/{id}` | Elimina un producto por su ID |

## Cómo ejecutar el proyecto en local

### 1. Clonar el repositorio

```bash
git clone [https://github.com/caroor16/sistema-inventarios.git](https://github.com/caroor16/sistema-inventarios.git)
cd sistema-inventarios
```

### 2. Backend (Spring Boot + MySQL)

**Requisitos:** JDK instalado y servidor **MySQL** corriendo en el puerto `3306`. La base de datos `inventario_db` se crea automáticamente si no existe.

**Variables de entorno** (configuradas en `backend/src/main/resources/application.properties`):
- `DB_PASSWORD` *(obligatoria)*: tu contraseña de MySQL.
- `DB_USERNAME` *(opcional)*: usuario de MySQL (por defecto `root`).

**Ejecución:**
- **Desde IntelliJ IDEA:** abrí la carpeta `backend/`, entrá a **Edit Configurations... → Environment variables**, agregá `DB_PASSWORD=tu_contraseña` y ejecutá `InventariosApplication`.
- **Desde PowerShell:**
  ```powershell
  cd backend
  $env:DB_PASSWORD="tu_contraseña"
  .\mvnw.cmd spring-boot:run
  ```

El servidor levanta en `http://localhost:8081`.

### 3. Frontend (Angular)

**Requisitos:** Node.js, npm y Angular CLI.

```bash
cd frontend
npm install
ng serve -o
```

La aplicación se abre en `http://localhost:4200`.

### Rutas del frontend

| Ruta | Vista |
| :--- | :--- |
| `/productos` | Listado general de productos |
| `/agregar-producto` | Formulario para crear un producto |
| `/editar-producto/:id` | Formulario para editar un producto existente |
