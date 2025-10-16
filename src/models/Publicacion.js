const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const Counter = require('./Counter'); // Importa el modelo Counter

const PublicacionesSchema = new Schema({
  id_publicacion: { type: Number, unique: true },
  usuario: { type: Number, required: true },
  imagen: { type: String, required: true },
  descripcion: { type: String, required: true },
  fecha_publicacion: { type: Date, default: Date.now }
});

// Pre-save hook para incrementar id_publicacion
PublicacionesSchema.pre('save', function(next) {
  const doc = this;

  if (doc.isNew) {
    Counter.findByIdAndUpdate(
      { _id: 'id_publicacion' }, // clave del contador
      { $inc: { seq: 1 } },      // incrementa en 1
      { new: true, upsert: true } // crea si no existe y devuelve el nuevo documento
    )
    .then(counter => {
      if (!counter) {
        return next(new Error('No se pudo obtener el contador para id_publicacion'));
      }
      doc.id_publicacion = counter.seq; // asigna el valor incrementado al campo correcto
      next();
    })
    .catch(err => next(err));
  } else {
    next();
  }
});

module.exports = mongoose.model('Publicacion', PublicacionesSchema, 'publicaciones');
