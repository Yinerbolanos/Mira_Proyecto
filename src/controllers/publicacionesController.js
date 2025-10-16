let Publicacion = require('../models/Publicacion');

const PublicacionesController = {

    // Obtener todas las publicaciones
obtenerPublicaciones: function (req, res) {
    Publicacion.find({})
        .populate({
        path: 'usuario',
        select: 'id_publicacion nombre apellido email id_usuario'
        })
        .exec()
        .then(publicaciones => {
        if (!publicaciones || publicaciones.length === 0) {
            return res.status(404).send({ message: "No se encontraron publicaciones" });
        }

        const publicacionesFiltradas = publicaciones.map(pub => ({
            id_publicacion: pub.id_publicacion,
            usuario: pub.usuario,
            imagen: pub.imagen,
            descripcion: pub.descripcion,
            fecha_publicacion: pub.fecha_publicacion
        }));

        const acceptHeader = req.headers.accept || '';

        if (acceptHeader.includes('application/json')) {
            // Petición desde Thunder Client o Postman
            return res.status(200).json({ publicaciones: publicacionesFiltradas });
        }

        // Petición desde navegador
        return res.render('home', {
            publicaciones: publicacionesFiltradas,
            usuario: req.usuario || null
        });
        })
        .catch(err => {
        console.error(err);
        return res.status(500).send({ message: "Error al realizar la petición: " + err });
        });
    },


    obtenerPublicacionPorId: function(req, res) {
        const id = parseInt(req.params.id);

        Publicacion.findOne({ id_publicacion: id })
        .populate({
            path: 'usuario',
            select: 'nombre apellido email id_usuario'
        })
        .then(publicacion => {
            if (!publicacion) {
                return res.status(404).json({ message: 'Publicación no encontrada' });
            }

            const acceptHeader = req.headers.accept || '';
            const isApiRequest = acceptHeader.includes('application/json') || req.xhr;

            if (isApiRequest) {
                return res.status(200).json({ publicacion });
            }

            // Si es request web, renderizar vista, aquí puedes ajustar el nombre y la ruta
            res.render('detallePublicacion', { publicacion });
        })
        .catch(err => {
            console.error(err);
            res.status(500).json({ message: 'Error al obtener la publicación: ' + err.message });
        });
    },

crearPublicacion: function (req, res) {
    const { usuario, imagen, descripcion } = req.body;

    if (!usuario || !imagen || !descripcion) {
      return res.status(400).json({ message: 'Todos los campos son obligatorios' });
    }

    const nuevaPublicacion = new Publicacion({
      usuario,
      imagen,
      descripcion
    });

    nuevaPublicacion.save()
      .then(publicacionGuardada => {
        const acceptHeader = req.headers.accept || '';
        const isApiRequest = acceptHeader.includes('application/json') || req.xhr;

        if (isApiRequest) {
          return res.status(201).json({
            message: 'Publicación creada exitosamente',
            publicacion: publicacionGuardada
          });
        }

        res.redirect('/home');
      })
      .catch(err => {
        console.error(err);
        res.status(500).json({ message: 'Error al crear la publicación: ' + err.message });
      });
  },

    actualizarPublicacion: function(req, res) {
        const id = parseInt(req.params.id);  // Convertimos a número porque id_publicacion es Number
        const { imagen, descripcion } = req.body;

        if (!imagen && !descripcion) {
            return res.status(400).json({ message: 'Debe enviar al menos un campo para actualizar' });
        }

        const updateData = {};
        if (imagen) updateData.imagen = imagen;
        if (descripcion) updateData.descripcion = descripcion;

        Publicacion.findOneAndUpdate({ id_publicacion: id }, updateData, { new: true })
        .then(publicacionActualizada => {
            if (!publicacionActualizada) {
                return res.status(404).json({ message: 'Publicación no encontrada' });
            }

            const acceptHeader = req.headers.accept || '';
            const isApiRequest = acceptHeader.includes('application/json') || req.xhr;

            if (isApiRequest) {
                return res.status(200).json({
                    message: 'Publicación actualizada exitosamente',
                    publicacion: publicacionActualizada
                });
            }

            res.redirect('/home');
        })
        .catch(err => {
            console.error(err);
            res.status(500).json({ message: 'Error al actualizar la publicación: ' + err.message });
        });
    },

    eliminarPublicacion: function(req, res) {
        const id = parseInt(req.params.id); // Convertimos a número porque id_publicacion es Number

        Publicacion.findOneAndDelete({ id_publicacion: id })
        .then(publicacionEliminada => {
            if (!publicacionEliminada) {
                return res.status(404).json({ message: 'Publicación no encontrada' });
            }

            const acceptHeader = req.headers.accept || '';
            const isApiRequest = acceptHeader.includes('application/json') || req.xhr;

            if (isApiRequest) {
                return res.status(200).json({ message: 'Publicación eliminada exitosamente' });
            }

            res.redirect('/home');
        })
        .catch(err => {
            console.error(err);
            res.status(500).json({ message: 'Error al eliminar la publicación: ' + err.message });
        });
    },

}
module.exports= PublicacionesController