const Usuario = require('../models/usuario');
const bcrypt = require('bcryptjs');
const usuarioCtrl = {};

// 1. Obtener todos (Mantenido)
usuarioCtrl.getUsuarios = async (req, res) => {
    const usuarios = await Usuario.find();
    res.json(usuarios);
};

// 2. Guardar (Mantenido - ¡No tocar!)
usuarioCtrl.createUsuario = async (req, res) => {
    const { nombre, email, password } = req.body;
    const nuevoUsuario = new Usuario({ nombre, email, password });
    await nuevoUsuario.save();
    res.json({ status: 'Usuario guardado' });
};

// 3. Login (Mantenido - ¡No tocar!)
usuarioCtrl.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const usuario = await Usuario.findOne({ email }); 
        if (!usuario) return res.status(401).json({ message: 'Usuario no encontrado' });

        const esValida = await bcrypt.compare(password, usuario.password);
        if (esValida) {
            res.json({ status: 'Bienvenido', nombre: usuario.nombre });
        } else {
            res.status(401).json({ message: 'Contraseña incorrecta' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error', error: error.message });
    }
};

// 4. Editar (CORREGIDO)
usuarioCtrl.editUsuario = async (req, res) => {
    const { id } = req.params;
    const usuarioEditado = {
        nombre: req.body.nombre,
        email: req.body.email
        // No editamos el password aquí para no romper la encriptación por ahora
    };
    await Usuario.findByIdAndUpdate(id, { $set: usuarioEditado }, { new: true });
    res.json({ status: 'Usuario actualizado' });
};

// 5. Eliminar (CORREGIDO)
usuarioCtrl.deleteUsuario = async (req, res) => {
    await Usuario.findByIdAndDelete(req.params.id);
    res.json({ status: 'Usuario eliminado' });
};

// Auxiliar para obtener uno solo
usuarioCtrl.getUsuario = async (req, res) => { 
    const usuario = await Usuario.findById(req.params.id);
    res.json(usuario); 
};

module.exports = usuarioCtrl;