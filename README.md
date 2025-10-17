# Kanban Board - Taller 2.1

Integrantes:
- Tu Nombre (persona que sube el repo)
- Integrante 2
- Integrante 3

## Tecnologías
- Frontend: React + react-beautiful-dnd + axios (Vite)
- Backend: Node.js + Express + MongoDB (Mongoose)
- Auth: JWT, bcrypt

## Ejecutar local

1. Backend:
   - cd backend
   - cp .env.example .env  (editar MONGO_URI y JWT_SECRET)
   - npm install
   - npm run dev

2. Frontend:
   - cd frontend
   - npm install
   - npm start

3. Abrir http://localhost:5173 (o el puerto de Vite) y usar la app.

Usuario de prueba:
- email: demo@ejemplo.com
- password: Demo1234

## Endpoints principales
- POST /api/auth/register
- POST /api/auth/login
- GET /api/boards
- POST /api/boards
- POST /api/columns/:boardId
- POST /api/tasks/:columnId
- PUT /api/tasks/:id

## Checklist antes de entregar
- [ ] Subir todo al repo (una persona por grupo)
- [ ] README con nombres de integrantes
- [ ] .env.example sin credenciales reales
- [ ] Demo o instrucciones para crear usuario
