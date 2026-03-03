// 1. Configuración: Importar el pool de conexiones
// (Asegúrate de que la ruta './db' coincida con tu archivo de configuración real)
const pool = require('./db-connect'); 

// 2. Crear una Función Asíncrona
async function obtenerUsuarios() {
  try {
    // 3. Ejecutar la Consulta
    // Usamos await porque pool.query devuelve una promesa
    const resultado = await pool.query('SELECT * FROM usuarios');

    // 4. Mostrar los Resultados
    // resultado.rows contiene un arreglo con los registros de la tabla
    console.log('Lista de usuarios obtenidos con éxito:');
    console.table(resultado.rows); // console.table formatea los datos de forma muy visual en la consola
    
  } catch (error) {
    // 5. Manejar Errores
    console.error('Error al ejecutar la consulta:', error.message);
  } finally {
    // Opcional: Cerrar el pool si este script solo se ejecuta una vez y termina
    // await pool.end(); 
  }
}

// 6. Ejecutar la función
obtenerUsuarios();

async function obtenerUsuarioPorEmail(email) {
  try {
    // Usamos un marcador de posición ($1) para el valor
    const sql = 'SELECT * FROM usuarios WHERE email = $1';
    const valores = [email];

    // Pasamos el valor en un arreglo como segundo argumento
    const resultado = await pool.query(sql, [email]);

    if (resultado.rows.length > 0) {
      console.log(`Usuario con email ${email} encontrado:`);
      console.table(resultado.rows);
    } else {
      console.log(`No se encontró ningún usuario con el email ${email}`);
    }
    
  } catch (error) {
    console.error('Error al buscar usuario:', error.message);
  }
}

// Llama a la función para probar (por ejemplo, con el ID 1)
obtenerUsuarioPorEmail('luis.fernandez@example.com');