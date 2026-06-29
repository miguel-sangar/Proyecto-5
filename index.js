// Importamos express:
const express = require("express");
// Importamos la función de conexión con MongoDB:
const conectDB = require("./src/config/connect.js");
// Importamos el router de los vinilos:
const MoviesRouter = require("./src/routes/Movies.routes.js");

// Creamos el servidor:
const server = express();

// Indicamos que vamos a usar datos json:
server.use(express.json());

// Nos conectamos con MongoDB:
conectDB();

// Definimos el puerto:
const PORT = 8080;

//-------RUTAS-------:
server.use("/api/movies", MoviesRouter);
// Ruta no encontrada:
server.use((req,res) => {
    return res.status(404).json({"error": "ruta no encontrada"});
});

// Levantamos el servidor:
server.listen(PORT, () => {
    console.log(`✅ Servidor levantado en http://localhost:${PORT}`);
});