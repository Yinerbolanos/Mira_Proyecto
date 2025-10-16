const express = require('express')
const path = require('path');
const mira_rutas_api = require('./src/routes/RutasApi')
const mira_rutas_web = require('./src/routes/rutasweb')

const app = express()

// settings
app.set('port', process.env.PORT || 3000)


// 📂 Motor de plantillas EJS
app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');



// middleware
app.use(express.json())
app.use(express.urlencoded({extended: true}))

// Archivos estáticos (CSS, JS, imágenes, etc.)
app.use(express.static(path.join(__dirname, 'public')));


// routes
app.use('/api', mira_rutas_api)

// Ruta principal (web)
app.use('/', mira_rutas_web)

module.exports = app

