// Importamos el modelo de Movies para utilizar los métodos de MongoDB:
const Movies = require("../models/Movies.model");

const getMovie = async(req,res) => {
    try{
        const Movie = await Movies.find();
        return res.status(200).json(Movie);
    }catch(error){
        return res.status(500).json({"Error obteniendo las películas": error.message});
    }
}

const getMovieById = async(req,res) => {
    try{
        const {id} = req.params;
        const MoviesById = await Movies.findById(id);
        if(!MoviesById){
            return res.status(404).json({"Error": "No se encontró ninguna película con ese ID"});
        }
        return res.status(200).json(MoviesById);
    }catch(error){
        return res.status(500).json({"Error obteniendo la película por ID": error.message});
    }
}

const createMovie = async(req,res) => {
    try{
        const movieData = {
            ...req.body,
            year: Number(req.body.year),
            duration: Number(req.body.duration)
        };

        const newMovie = new Movies(movieData);
        const savedMovie = await newMovie.save();
        return res.status(201).json(savedMovie);
    }catch(error){
        return res.status(500).json({"Error creando la película": error.message});
    }
}

const deleteMovie = async(req,res) => {
    try{
        const {id} = req.params;
        const deletedMovie = await Movies.findByIdAndDelete(id);
        if(!deletedMovie){
            return res.status(404).json({"Error": "No se encontró ninguna película con ese ID para eliminar"});
        }
        return res.status(200).json({"Mensaje": "Película eliminada"});
    }catch(error){
        return res.status(500).json({"Error eliminando la película": error.message});
    }
}

const updateMovie = async(req,res) => {
    try{
        const {id} = req.params;
        const updatedMovie = await Movies.findByIdAndUpdate(id, req.body, {new: true, runValidators: true});
        if(!updatedMovie){
            return res.status(404).json({"Error": "No se encontró la película con ese ID para actualizar"});
        }
        return res.status(200).json(updatedMovie);
    }catch(error){
        return res.status(500).json({"Error actualizando la película": error.message});
    }
}


module.exports = {getMovie,getMovieById,createMovie,deleteMovie,updateMovie};