// Cargamos las variables de entorno desde el archivo .env
require('dotenv').config();

// Paso 2: Importamos la clase Pool desde la librería pg
const { Pool } = require('pg');

// Paso 3: Configuración del Pool de Conexiones
// Usamos process.env para leer los datos del archivo .env y no exponer credenciales.
const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

// Paso 4: Verificación de la Conexión con Async/Await
async function verificarConexion() {
    try {
        // Bloque try: Intentamos obtener un cliente del pool
        const client = await pool.connect();
        console.log('¡Éxito! Conexión establecida correctamente con PostgreSQL.');
        
        // Importante: Aunque la prueba es sencilla, es una buena práctica liberar siempre el cliente.
        client.release();
    } catch (err) {
        // Bloque catch: Capturamos y mostramos el error si la conexión falla
        console.error('Error al conectar con la base de datos.');
        console.error('Detalles del error:', err.message);
    } finally {
        // Cerramos el pool para que el script de Node.js pueda finalizar su ejecución en la terminal.
        await pool.end();
    }
}

module.exports = pool;

// Ejecutamos la función
verificarConexion();

