const { Router } = require('express')
const UsuarioController = require('../controllers/usuariosController')
const PublicacionesController = require('../controllers/publicacionesController')

const router = Router()


//Rutas para usuarios
router.get('/usuarios', UsuarioController.obtenerUsuarios)
router.get('/usuario/:id', UsuarioController.obtenerUsuariosID)
router.post('/usuario', UsuarioController.crearUsuario)
router.put('/usuario/:id', UsuarioController.actualizarUsuario)
router.delete('/usuario/:id', UsuarioController.eliminarUsuario)

//Rutas para publicaciones

router.get('/publicaciones',PublicacionesController.obtenerPublicaciones)
router.get('/publicacion/:id',PublicacionesController.obtenerPublicacionPorId)
router.post('/publicacion',PublicacionesController.crearPublicacion)
router.put('/publicaciones/:id', PublicacionesController.actualizarPublicacion);
router.delete('/publicaciones/:id', PublicacionesController.eliminarPublicacion);




module.exports = router