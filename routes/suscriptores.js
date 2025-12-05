var express = require('express');
var router = express.Router();

const axios = require('axios');
const API_URL = 'http://localhost:4444/rest/suscriptores';
const API_INTERESES = 'http://localhost:4444/rest/intereses';

// tabla de suscriptores
router.get('/', async function (req, res, next) {
    try {
        const response = await axios.get(`${API_URL}/findAll/json`);
        const suscriptores = response.data;
        res.render('suscriptores_lista', {
            title: 'Suscriptores',
            subtitle: 'Listado de suscriptores',
            suscriptores
        });
    } catch (err) {
        console.error('Error obteniendo suscriptores:', err.message);
        res.render('suscriptores_lista', {
            title: 'Suscriptores',
            subtitle: 'Listado de suscriptores',
            suscriptores: []
        });
    }
});

// Nuevo suscriptor 
router.get('/new', async function (req, res, next) {
    try {
        const resp = await axios.get(`${API_INTERESES}/findAll/json`);
        const intereses = resp.data;
        res.render('suscriptores_nuevo', { title: 'Nuevo suscriptor', intereses });
    } catch (err) {
        console.error('Error obteniendo intereses:', err.message);
        res.render('suscriptores_nuevo', { title: 'Nuevo suscriptor', intereses: [] });
    }
});


// guardar suscriptor
router.post('/save', async function (req, res, next) {
    const { nombre, email, fecha_registro } = req.body;
    let interesesIds = req.body.interesesIds || [];

    if (!Array.isArray(interesesIds)) {
        interesesIds = [interesesIds];
    }

    try {
        await axios.post(`${API_URL}/save`, {
            nombre,
            email,
            fecha_registro,
            interesesIds
        });
        res.redirect('/suscriptores');
    } catch (err) {
        console.error('Error guardando suscriptor:', err.message);
        res.redirect('/suscriptores');
    }
});


// por ID 
router.get('/by-id', function (req, res, next) {
    res.render('suscriptores_buscar_id', { title: 'Buscar por ID', suscriptor: null });
});

// por ID
router.post('/by-id', async function (req, res, next) {
    const id = parseInt(req.body.id);

    if (isNaN(id)) {
        return res.render('suscriptores_buscar_id', { title: 'Buscar por ID', suscriptor: null });
    }

    try {
        const response = await axios.get(`${API_URL}/findById/${id}/json`);
        const data = response.data;
        const suscriptor = data.length > 0 ? data[0] : null;

        res.render('suscriptores_detalle', {
            title: 'Detalle de suscriptor',
            suscriptor
        });
    } catch (err) {
        console.error('Error buscando por ID:', err.message);
        res.render('suscriptores_detalle', {
            title: 'Detalle de suscriptor',
            suscriptor: null
        });
    }
});

// por rango de fechas 
router.get('/by-date', function (req, res, next) {
    res.render('suscriptores_buscar_fecha', { title: 'Buscar por rango de fechas' });
});

// por rango de fechas 
router.post('/by-date', async function (req, res, next) {
    const { from, to } = req.body;

    try {
        const response = await axios.get(
            `${API_URL}/findByDateRange/json`,
            { params: { from, to } }
        );
        const suscriptores = response.data;

        res.render('suscriptores_lista', {
            title: 'Suscriptores',
            subtitle: `Suscriptores del ${from} al ${to}`,
            suscriptores
        });
    } catch (err) {
        console.error('Error buscando por fechas:', err.message);
        res.render('suscriptores_lista', {
            title: 'Suscriptores',
            subtitle: `Suscriptores del ${from} al ${to}`,
            suscriptores: []
        });
    }
});

module.exports = router;
