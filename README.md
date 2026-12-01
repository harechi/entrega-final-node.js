# API de productos

API REST para consultar y administrar productos. Está desarrollada con Node.js y Express, guarda los datos en Cloud Firestore y protege las operaciones de administración con JWT.

## Iniciar el servidor

```bash
npm run start
```

El servidor queda disponible en `http://localhost:3000`. Para desarrollo, se puede usar `npm run dev`.

La ruta `GET /` confirma que el servidor está activo. Para comprobar también la conexión con Firestore, consulto `GET /api/products`; una respuesta `200` con `[]` indica que la conexión funcionó y todavía no hay productos.

## Probar la API

En Postman, creo una solicitud, elijo el método HTTP, ingreso la URL y configuro el cuerpo en **Body → raw → JSON** cuando corresponda.

### Iniciar sesión

Envio una solicitud `POST` a:


http://localhost:3000/auth/login

Cuerpo JSON, usando los valores configurados en `.env`:

{
  "email": "admin@gmail.com",
  "password": "123456"
}

La respuesta correcta incluye un `token`. Para las operaciones protegidas, en Postman selecciono **Authorization → Bearer Token** y pego el token. Por defecto, vence en dos horas; si vence, hay que iniciar sesión de nuevo.

### Rutas disponibles

| Método | Ruta | Acceso | Descripción |

| `GET` | `/` | Público | Comprueba que el servidor está activo. |
| `POST` | `/auth/login` | Público | Inicia sesión y devuelve un JWT. |
| `GET` | `/api/products` | Público | Lista los productos. |
| `GET` | `/api/products/:id` | Público | Consulta un producto por su ID de Firestore. |
| `POST` | `/api/products/create` | Administrador | Crea un producto. |
| `PUT` | `/api/products/:id` | Administrador | Actualiza campos de un producto. |
| `PATCH` | `/api/products/:id` | Administrador | Actualiza campos de un producto. |
| `DELETE` | `/api/products/:id` | Administrador | Elimina un producto. |

Para crear un producto, envio `POST http://localhost:3000/api/products/create` con el token de administrador y un JSON con los elementos que quiero


`title`, `price` y `category` son obligatorios al crear un producto. `price` debe ser un número mayor o igual a cero; `stock`, si se envía, debe ser un entero no negativo. Para actualizar, reemplazo `:id` en la ruta por el ID devuelto al crear o consultar el producto y enviá los campos que quieras cambiar.

### Respuestas y errores

- `200`: operación correcta.
- `201`: producto creado.
- `400`: datos faltantes o inválidos.
- `401`: credenciales incorrectas o token ausente, inválido o vencido.
- `403`: el usuario autenticado no tiene permisos de administrador.
- `404`: ruta o producto inexistente.
- `500`: error interno o de conexión con Firebase. Revisá la terminal donde corre el servidor para ver el detalle.


## Estructura del proyecto

index.js                 Inicio y configuración del servidor
src/
  config/firebase.js     Conexión con Firestore
  controllers/           Controladores HTTP
  middlewares/           Autenticación y manejo de errores
  models/                Acceso a los datos
  routes/                Rutas de la API
  services/              Lógica de productos y validaciones

