const { Router } = require('express')
const path = require('path');
const UsuarioController = require('../controllers/usuariosController')
const PublicacionesController = require('../controllers/publicacionesController')

const router = Router()

router.get('/', (req, res) => {
  res.redirect('/inicio_sesion')});

router.get('/registro', (req, res) => {
    res.sendFile(path.join(__dirname, '../../views/registro.html'))})

// Acción de registro (guardar usuario)
router.post('/registro', UsuarioController.crearUsuario)

router.get('/inicio_sesion', (req, res) => {
    res.sendFile(path.join(__dirname, '../../views/inicio_sesion.html'))})

router.post('/inicio_sesion', UsuarioController.iniciarSesion)

router.get('/home', PublicacionesController.obtenerPublicaciones); 



module.exports = router