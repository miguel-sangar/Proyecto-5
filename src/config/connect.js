// Importamos mongoose para utilizar su método de conexión:
const mongoose = require("mongoose");

// Definimos una función de conexión con mongo:
const connectDB = async() => {
    try{
        await mongoose.connect("mongodb://localhost:27017/Movies",
            {
                serverSelectionTimeoutMS:7000
            });
        console.log("🛜  Conectado con la base de datos de MongoDB");
    }catch(error){
        // Si en 7 segundos no se conecta, lanzar mensaje de error:
        console.log("❌ Error conectando con la base de datos de MongoDB",error.message)
    }
}

module.exports = connectDB;