// Importamos mongoose para conectarnos y desconectarnos de la base de datos:
const mongoose = require("mongoose");

// Importamos el modelo de Movies porque vamos a usar métodos de Mongo para hacer colección y manipularla:
const Movies = require("../models/Movies.model");

// Importamos el array de Movies que vamos a inyectar:
const moviesData = require("./data");

// Convertimos los datos en documentos de MongoDB mediante el modelo:
const moviesDocuments = moviesData.map((data) => new Movies(data));

const seedMovies = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/Movies", {
      serverSelectionTimeoutMS: 7000,
    });

    const allMovies = await Movies.find();

    if (allMovies.length) {
      await Movies.collection.drop();
      console.log("Colección borrada");
    }

    await Movies.insertMany(moviesDocuments);
    console.log("Películas insertadas exitosamente");
  } catch (error) {
    console.error("Error al insertar las películas:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

seedMovies();