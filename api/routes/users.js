const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.json({ mensaje: 'Lista de usuarios' });
});

router.post('/', (req, res) => {
    const usuario = req.body;
    res.status(201).json({ mensaje: 'Usuario creado', usuario });
});

router.put('/:id', (req, res) => {
    const { id } = req.params;
    const datos = req.body;
    res.json({ mensaje: `Usuario ${id} actualizado`, datos });
});

router.delete('/:id', (req, res) => {
    const { id } = req.params;
    res.json({ mensaje: `Usuario ${id} eliminado` });
});

module.exports = router;