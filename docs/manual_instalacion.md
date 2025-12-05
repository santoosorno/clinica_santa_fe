# Manual de Instalación (entorno local)

## Requisitos
- Node.js >= 14, npm
- MySQL o MariaDB
- Git (opcional)

## Pasos básicos (ejemplo con Node.js)
1. Clonar repo o descomprimir `clinica_ready.zip`.
2. Crear base de datos `clinica_db` en MySQL.
3. Ejecutar `sql/schema.sql` para crear tablas.
4. Crear archivo `.env` con datos de conexión:
```
DB_HOST=localhost
DB_USER=root
DB_PASS=tu_password
DB_NAME=clinica_db
PORT=3000
JWT_SECRET=secreto_demo
```
5. `npm install` (si existe package.json). 6. `node index.js` o `npm start` para levantar el backend.
7. Subir frontend a Vercel y apuntar el API en variables de entorno.


## Backend
Se agregó la carpeta `backend/` con un ejemplo de API en Node.js que consume procedimientos almacenados.
