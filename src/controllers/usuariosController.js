let Usuario = require('../models/Usuario');

const UsuarioController = {

    // Obtener todos los usuarios
    obtenerUsuarios: function (req, res) {
        Usuario.find({})
        .exec()
        .then(usuarios => {
            if (!usuarios.length) return res.status(404).send({ message: 'No existen usuarios' });
            return res.status(200).send({ usuarios });
        })
        .catch(err => res.status(500).send({ message: 'Error al realizar la petición: ' + err }));
    },

    // Obtener usuario por ID incremental
    obtenerUsuariosID: function (req, res) {
        let usuarioId = req.params.id;

        if (!usuarioId)
        return res.status(400).send({ message: 'Debe enviar un id válido' });

        Usuario.findOne({ id_usuario: usuarioId })
        .exec()
        .then(data => {
            if (!data) return res.status(404).send({ message: 'El usuario no existe' });
            return res.status(200).send({ usuario: data });
        })
        .catch(err => res.status(500).send({ message: 'Error al realizar la petición: ' + err }));
    },

    // Crear usuario
    crearUsuario: async function (req, res) {
        try {
        const { nombre, apellido, email, password } = req.body;
        if (!nombre || !apellido || !email || !password) {
            return res.status(400).send({ message: 'Todos los campos son obligatorios' });
        }

        const nuevoUsuario = new Usuario({ nombre, apellido, email, password });
        const usuarioGuardado = await nuevoUsuario.save();

         if (req.headers['content-type'] !== 'application/json') {
            console.log('Usuario creado correctamente:', usuarioGuardado.email);
            return res.redirect('/home');
        }

        res.redirect('/home');

        } catch (err) {
        res.status(500).send({ message: 'Error al crear el usuario: ' + err });
        }
    },

    actualizarUsuario: function (req, res) {
        let usuarioId=req.params.id;
        let usuarioActualizado=req.body;

        if (!usuarioId) {
            return res.status(400).send({ message: 'Debe proporcionar el ID del usuario' });
        }

        Usuario.findOneAndUpdate({id_usuario: usuarioId},
            usuarioActualizado, {new:true})

        .then(usuarioActualizado => {
            if (!usuarioActualizado){
                return res.status(404).send({message:"El usuario no existe"})
            }

            return res.status(200).send({message:"usuarios actualizado",usuarios: usuarioActualizado})
        })

        .catch(err => res.status(500).send({message:"Error al actualizar el usuario: "+ err}))
    },

    eliminarUsuario: function (req,res){
        let usuarioId=req.params.id;
        
        if (!usuarioId){
            return res.status(400).send({message:"Debe proporcionar el ID del usuario"})
        }

        
        Usuario.findOneAndDelete({id_usuario: usuarioId})

        .then(usuarioEliminado=>{
            if (!usuarioEliminado){
                return res.status(400).send({message:"El usuario no existe"})
            }

            return res.status(200).send({message:"usuarios eliminado", usuarios: usuarioEliminado})
        })

        .catch (err =>{

            return res.status(500).send ({message: 'Error al eliminar el usuario:'+ err})

        })
    },

    iniciarSesion: function (req,res){
        const {email,password} = req.body;

        if (!email || !password){
            return res.status (400).send({message: 'Email y Contraseña son obligatorios'})
        }

        Usuario.findOne({email: email, password: password})
        .exec()
        .then (usuario =>{
            if (!usuario){
                return res.status(401).send({message: 'Usuario no encontrado'})
            }

            console.log('Inicio de sesíon exitoso',usuario.email)
            res.redirect('/home')
        })

        .catch(err => {
            res.status(500).send({ message: 'Error al iniciar sesión: ' + err });
        });
    }
    
}

module.exports = UsuarioController;
