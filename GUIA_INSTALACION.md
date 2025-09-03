# Guía de Instalación - Propel

Esta guía te ayudará a configurar y ejecutar el proyecto Propel después de clonarlo desde el repositorio.

## Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** (versión 18 o superior) - [Descargar aquí](https://nodejs.org/)
- **npm** (viene incluido con Node.js)
- **PostgreSQL** (para la base de datos) - [Descargar aquí](https://www.postgresql.org/download/)

## Estructura del Proyecto

El proyecto está dividido en dos partes principales:

- **propelFront**: Frontend construido con React + TypeScript + Vite
- **propelBack**: Backend construido con Node.js + Express + TypeScript

## Instalación

### 1. Configuración del Backend (propelBack)

```bash
# Navegar al directorio del backend
cd propelBack

# Instalar dependencias
npm install

# Crear archivo de variables de entorno
cp .env.example .env  # Si existe, si no, crear manualmente
```

#### Configurar variables de entorno (.env)
Crea un archivo `.env` en la carpeta `propelBack` con las siguientes variables:

```env
# Puerto del servidor
PORT=5000

# Configuración de la base de datos PostgreSQL
DB_HOST=localhost
DB_PORT=5432
DB_NAME=propel_db
DB_USER=tu_usuario
DB_PASSWORD=tu_contraseña

# Configuración de correo electrónico (para nodemailer)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=tu_email@gmail.com
EMAIL_PASSWORD=tu_contraseña_de_aplicacion
```

#### Configurar la base de datos
```bash
# Conectarse a PostgreSQL y crear la base de datos
psql -U postgres
CREATE DATABASE propel_db;
```

### 2. Configuración del Frontend (propelFront)

```bash
# Navegar al directorio del frontend
cd ../propelFront

# Instalar dependencias
npm install
```

## Ejecución del Proyecto

### Opción 1: Ejecutar en modo desarrollo (Recomendado)

**Terminal 1 - Backend:**
```bash
cd propelBack
npm run dev
```
El servidor backend se ejecutará en: `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd propelFront
npm run dev
```
El servidor frontend se ejecutará en: `http://localhost:5173`

### Opción 2: Ejecutar en modo producción

**Backend:**
```bash
cd propelBack
npm run build
npm start
```

**Frontend:**
```bash
cd propelFront
npm run build
npm run preview
```

## Scripts Disponibles

### Backend (propelBack)
- `npm run dev` - Ejecuta el servidor en modo desarrollo con nodemon
- `npm run build` - Compila TypeScript a JavaScript
- `npm start` - Ejecuta el servidor compilado

### Frontend (propelFront)
- `npm run dev` - Ejecuta el servidor de desarrollo con Vite
- `npm run build` - Construye la aplicación para producción
- `npm run lint` - Ejecuta ESLint para revisar el código
- `npm run preview` - Previsualiza la build de producción

## Tecnologías Utilizadas

### Backend
- **Express.js** - Framework web
- **TypeScript** - Tipado estático
- **PostgreSQL** - Base de datos
- **Nodemailer** - Envío de correos electrónicos
- **Helmet** - Seguridad HTTP
- **CORS** - Manejo de Cross-Origin Resource Sharing
- **Express Rate Limit** - Limitación de peticiones

### Frontend
- **React 19** - Biblioteca de interfaz de usuario
- **TypeScript** - Tipado estático
- **Vite** - Herramienta de construcción
- **Axios** - Cliente HTTP para API calls

## Solución de Problemas Comunes

### Error de conexión a la base de datos
- Verifica que PostgreSQL esté ejecutándose
- Confirma las credenciales en el archivo `.env`
- Asegúrate de que la base de datos `propel_db` exista

### Error de permisos de nodemailer
- Si usas Gmail, habilita la autenticación de dos factores
- Genera una contraseña de aplicación específica para nodemailer

### Puerto ocupado
- Si el puerto 5000 o 5173 está ocupado, puedes cambiarlos:
  - Backend: Modifica `PORT` en el archivo `.env`
  - Frontend: Vite asignará automáticamente un puerto disponible

## Desarrollo

Para contribuir al proyecto:

1. Crea una nueva rama para tu funcionalidad
2. Realiza tus cambios
3. Ejecuta las pruebas de linting: `npm run lint` (en propelFront)
4. Confirma que ambos servidores funcionen correctamente
5. Crea un pull request

## Contacto

Si tienes problemas con la instalación o ejecución del proyecto, revisa los logs de error en las consolas de ambos servidores para más información detallada.