let usuarios = [
    { id: 1, nombre: 'natalia', email: 'nata@example.com' },
    { id: 2, nombre: 'fernando', email: 'fernan@example.com' }
];

let nextId = 3;

const obtenerUsuarios = (req, res) => {
    res.json({
        success: true,
        data: usuarios,
        message: 'Lista de usuarios obtenida correctamente'
    });
};

const crearUsuario = (req, res) => {
    const { nombre, email } = req.body;
    
    if (!nombre || !email) {
        return res.status(400).json({
            success: false,
            message: 'Nombre y email son obligatorios'
        });
    }
    
    const nuevoUsuario = {
        id: nextId++,
        nombre,
        email
    };
    
    usuarios.push(nuevoUsuario);
    
    res.status(201).json({
        success: true,
        data: nuevoUsuario,
        message: 'Usuario creado correctamente'
    });
};

const actualizarUsuario = (req, res) => {
    const { id } = req.params;
    const { nombre, email } = req.body;
    
    const usuarioIndex = usuarios.findIndex(u => u.id === parseInt(id));
    
    if (usuarioIndex === -1) {
        return res.status(404).json({
            success: false,
            message: 'Usuario no encontrado'
        });
    }
    
    if (nombre) usuarios[usuarioIndex].nombre = nombre;
    if (email) usuarios[usuarioIndex].email = email;
    
    res.json({
        success: true,
        data: usuarios[usuarioIndex],
        message: `Usuario ${id} actualizado correctamente`
    });
};

const eliminarUsuario = (req, res) => {
    const { id } = req.params;
    
    const usuarioIndex = usuarios.findIndex(u => u.id === parseInt(id));
    
    if (usuarioIndex === -1) {
        return res.status(404).json({
            success: false,
            message: 'Usuario no encontrado'
        });
    }
    
    const usuarioEliminado = usuarios.splice(usuarioIndex, 1)[0];
    
    res.json({
        success: true,
        data: usuarioEliminado,
        message: `Usuario ${id} eliminado correctamente`
    });
};

module.exports = {
    obtenerUsuarios,
    crearUsuario,
    actualizarUsuario,
    eliminarUsuario
};