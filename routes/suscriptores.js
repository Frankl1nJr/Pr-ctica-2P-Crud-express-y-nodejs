var express = require('express');
var router = express.Router();

const { Op } = require('sequelize');
const Suscriptor = require('../models').suscriptor;
const Interes = require('../models').interes;

router.get('/findAll/json', async function (req, res, next) {
    try {
        const suscriptores = await Suscriptor.findAll({
            attributes: { exclude: ['updatedAt'] },
            include: [{
                model: Interes,
                attributes: ['descripcion'],
                through: { attributes: [] }
            }]
        });
        res.json(suscriptores);
    } catch (error) {
        console.error(error);
        res.status(400).send(error);
    }
});

router.get('/findById/:id/json', async function (req, res, next) {
    const id = parseInt(req.params.id);

    try {
        const suscriptores = await Suscriptor.findAll({
            attributes: { exclude: ['updatedAt'] },
            include: [{
                model: Interes,
                attributes: ['descripcion'],
                through: { attributes: [] }
            }],
            where: { id: id }
        });
        res.json(suscriptores);
    } catch (error) {
        console.error(error);
        res.status(400).send(error);
    }
});

router.get('/findByDateRange/json', async function (req, res, next) {
    const from = req.query.from;
    const to = req.query.to;

    try {
        const suscriptores = await Suscriptor.findAll({
            attributes: { exclude: ['updatedAt'] },
            include: [{
                model: Interes,
                attributes: ['descripcion'],
                through: { attributes: [] }
            }],
            where: {
                fecha_registro: {
                    [Op.between]: [new Date(from), new Date(to)]
                }
            }
        });
        res.json(suscriptores);
    } catch (error) {
        console.error(error);
        res.status(400).send(error);
    }
});

router.post('/save', async function (req, res, next) {
    let { nombre, email, fecha_registro, interesesIds } = req.body;

    try {
        const nuevo = await Suscriptor.create({
            nombre,
            email,
            fecha_registro: new Date(fecha_registro),
            createdAt: new Date(),
            updatedAt: new Date()
        });

        if (interesesIds) {
            if (!Array.isArray(interesesIds)) {
                interesesIds = [interesesIds];
            }
            interesesIds = interesesIds
                .map(id => parseInt(id))
                .filter(Boolean);

            if (interesesIds.length > 0) {
                await nuevo.setInteres(interesesIds);
            }
        }

        res.json(nuevo);
    } catch (error) {
        console.error(error);
        res.status(400).send(error);
    }
});


module.exports = router;
