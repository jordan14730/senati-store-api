# SENATI Blog API
API REST para un almacen de senati (usuarios y productos).

# Tecnologías
- Node.js + Express
- MongoDB + Mongoose
- REST API

# Instalación
npm install
npm run dev
# Variables de entorno (.env)
text
PORT=3000
MONGODB_URI=mongodb://mongodb:27017/senati_store
# Endpoints
# Usuarios (/api/Users)
Método    Endpoint              Descripción
GET       /api/users            Listar usuarios
GET       /api/users/:id        Obtener usuario
POST      /api/users            Crear usuario
PUT       /api/users/:id        Actualizar usuario
DELETE    /api/users/:id        Eliminar usuario

# Artículos (/api/products)

Método    Endpoint                            Descripción
GET       /api/products                       Listar productos
GET       /api/products/user/:userID          Filtrar productos por usuario
POST      /api/products                       Crear un nuevo producto
DELETE    /api/products/:id                   Eliminar producto

# Ejemplos de peticiones
# Crear usuario
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Jordan Calderon","email":"jordan@example.com","role":"admin"}'
# Autor
Jordan Calderon - Inegenieria de Software con Inteligencia Artificial 

# CÓMO EJECUTAR EL PROYECTO

```bash
# 1. Entrar a la carpeta del proyecto
cd senati-store-api

# 2. Instalar dependencias
npm install

# 3. Crear archivo .env (copiar el ejemplo de arriba)

# 4. Asegurar que MongoDB está corriendo
#    Windows: net start MongoDB
#    Linux: sudo systemctl start mongod

# 5. Ejecutar en modo desarrollo
npm run dev

# 6. Ver servidor corriendo
#    Deberías ver:
#    ✅ Conectado a MongoDB
#    Servidor corriendo en http://localhost:3000

