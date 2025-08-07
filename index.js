const express = require('express');
const cors = require('cors');
const usuariosRoutes = require('./api/routes/users');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        message: '¡Hola desde Express!',
        version: '1.0.0',
        endpoints: {
            usuarios: '/api/usuarios'
        }
    });
});

app.use('/api/usuarios', usuariosRoutes);

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});