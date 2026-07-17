# Portal Alumnos - Backend

API REST desarrollada en Node.js para la gestión y administración de alumnos.

## Tecnologías Utilizadas
* Node.js
* Express
* MongoDB (Mongoose)
* JSON Web Token (JWT)

## Instalación y Configuración

1. **Clonar el repositorio:**
   ```bash
   git clone [TU_URL_DEL_REPO]
   cd [NOMBRE_DE_TU_CARPETA]

   Instalar dependencias:

Bash
npm install
Configuración de entorno:
Crea un archivo .env en la raíz del proyecto y completa los campos con tus credenciales:

Code snippet
PORT=3000
MONGO_URI=mongodb+srv://usuario:password@cluster.mongodb.net/
MONGO_DB_NAME=nombre_de_tu_base_de_datos
JWT_SECRET=tu_clave_secreta_aqui
GMAIL_USERNAME=tu_correo@gmail.com
GMAIL_PASSWORD=tu_app_password_de_google
Ejecutar el proyecto:

Bash
npm run dev

| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Registrar un nuevo usuario |
| `POST` | `/api/auth/login` | Iniciar sesión y obtener token |
| `GET` | `/api/alumnos` | Listar todos los alumnos |
| `GET` | `/api/alumnos/:id` | Obtener detalle de un alumno |
| `POST` | `/api/alumnos` | Crear un nuevo alumno |
| `PUT` | `/api/alumnos/:id` | Editar información de un alumno |
| `DELETE` | `/api/alumnos/:id` | Eliminar un alumno |

Despliegue
URL de la App: [https://portal-alumnos-backend.onrender.com]
URL de la App: [portal-alumnos-frontend.vercel.app]

Desarrollado para el curso de Programación Full Stack - UTN.
