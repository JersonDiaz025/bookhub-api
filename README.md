# BookHub API

Un mini backend de **gestión de libros** creado con **Node.js + TypeScript + Express**, aplicando patrones de diseño simples (Repository + Service Layer) y buenas prácticas.

## Características

- Crear libros (`POST /books`)
- Listar libros (`GET /books`)
- Obtener resumen automático (`GET /books/:id/summary`)
- Arquitectura limpia y modular
- Simulación de microservicio (SummaryService)

## Estructura

```
domain/ → entidades del dominio  
application/ → lógica de negocio (servicios)  
infrastructure/ → base de datos, rutas, microservicios  
```

## Instalación y uso

```bash
git clone https://github.com/<tu-usuario>/bookhub-api.git
cd bookhub-api
npm install
npm run dev
```

El servidor se ejecutará en:
http://localhost:3000

## Ejemplos

### Crear un libro
```json
POST /books
{
  "title": "Clean Code",
  "author": "Robert C. Martin",
  "description": "Un libro sobre buenas prácticas de programación."
}
```

### Obtener resumen
```
GET /books/1/summary
```

**Respuesta:**
```json
{
  "summary": "Resumen automático: 'Clean Code' trata sobre Un libro sobre buenas prácticas..."
}
```

## Patrones aplicados

- **Repository Pattern:** abstrae el acceso a datos.
- **Service Layer Pattern:** concentra la lógica de negocio.
- **Dependency Injection:** los servicios reciben sus dependencias por constructor.
