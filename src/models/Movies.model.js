// Importamos mongoose para hacer un nuevo Schema de MongoDB:
const mongoose = require("mongoose");

// Definimos unos enums para utilizar en nuestro modelo:
const topic = ["Action", "Comedy", "Drama", "Fantasy", "Horror", "Mystery", "Romance", "Thriller", "Western"];
const ageRating = ["APT", "+7", "+12", "+16", "+18"];
const watched = ["No", "Yes", "Not sure"];

// Definimos el esquema de las películas que vamos a guardar en la base de datos:
const MoviesSchema = new mongoose.Schema(
    {
    title: {type: String, required: true, trim: true},
    director: {type: String, required: true, trim: true},
    year: {type: Number, required: true, trim: true},
    genre: {type: String, required: false, trim: true},
    duration: {type: Number, required: false, trim: true},
    theme: {type: String, enum: topic},
    rating: {type: String, enum: ageRating},
    watch: {type: String, enum: watched},
    },
    {
        timestamps: true,
        versionkey: false
    }
);

// Creamos el modelo en base al esquema que hemos configurado:
const Movies = mongoose.model("Movies", MoviesSchema);

module.exports = Movies;