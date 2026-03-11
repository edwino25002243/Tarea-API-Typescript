import express from 'express';
import type { Request, Response } from 'express';

const app = express();
const PORT = 3000;

// Middleware para procesar cuerpos de solicitudes en JSON
app.use(express.json());

// Ruta 1 (Base): Una ruta simple que devuelva un mensaje de bienvenida[cite: 12].
app.get('/', (req: Request, res: Response) => {
    res.json({ 
        mensaje: "¡Bienvenido al servidor base de Node.js con Express y TypeScript!" 
    });
});

// Ruta 2 (Params): Implementa una ruta que reciba un parámetro dinámico y responda utilizando dicho valor[cite: 13].
app.get('/usuario/:id', (req: Request, res: Response) => {
    // Tipado estricto asumiendo que el ID es un string, evitando 'any'.
    const userId: string = req.params.id as string; 
    res.json({
        mensaje: "Usuario encontrado exitosamente",
        idRecibido: userId
    });
});

// Ruta 3 (Query): Implementa una ruta que reciba parámetros de búsqueda y devuelva un JSON procesando esa información[cite: 14, 15].
app.get('/buscar', (req: Request, res: Response) => {
    // Extraemos el parámetro 'nombre' de la query string
    const nombre: string = req.query.nombre as string || 'Término no especificado';
    
    res.json({
        mensaje: "Resultados de la búsqueda",
        terminoBuscado: nombre
    });
});

// Levanta un servidor funcional que escuche en un puerto especifico.
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose de forma estricta en http://localhost:${PORT}`);
});