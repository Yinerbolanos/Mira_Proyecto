let mongoose = require('mongoose')
let Schema = mongoose.Schema

let UsuariosSchema = Schema ({
    id_usuario: Number,
    nombre: String,
    apellido: String,
    email: {type:String, unique: true},
    password: String,
})


// Función para obtener el siguiente ID incremental
UsuariosSchema.pre('save', async function (next) {
  if (this.isNew) {
    const counters = mongoose.connection.collection('counters');

    // Buscar el contador
    let counter = await counters.findOne({ _id: 'usuarioId' });

    if (!counter) {
      // Si no existe, crear el contador con seq = 1
      await counters.insertOne({ _id: 'usuarioId', seq: 1 });
      this.id_usuario = 1;
    } else {
      // Incrementar y obtener el nuevo valor
      const updateResult = await counters.findOneAndUpdate(
        { _id: 'usuarioId' },
        { $inc: { seq: 1 } },
        { returnDocument: 'after' } // devuelve el valor actualizado
      );

      // En algunas versiones de Mongo, el valor viene en updateResult.value
      if (updateResult.value && updateResult.value.seq !== undefined) {
        this.id_usuario = updateResult.value.seq;
      } else {
        // Si por alguna razón no vino el valor, lo leemos manualmente
        const nuevoValor = await counters.findOne({ _id: 'usuarioId' });
        this.id_usuario = nuevoValor.seq;
      }
    }
  }

  next();
});




module.exports = mongoose.model('Usuario',UsuariosSchema, 'usuarios')