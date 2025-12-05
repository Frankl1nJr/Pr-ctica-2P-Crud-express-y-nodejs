var express = require('express');
var router = express.Router();

const Interes = require('../models').interes;

router.get('/findAll/json', async function (req, res, next) {
    try {
        const intereses = await Interes.findAll({
            attributes: { exclude: ['createdAt', 'updatedAt'] }
        });
        res.json(intereses);
    } catch (error) {
        console.error(error);
        res.status(400).send(error);
    }
});

module.exports = router;
