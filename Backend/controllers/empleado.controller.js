const Empleado = require('../models/empleado');
const empleadoCtrl = {};

// Obtener todos
empleadoCtrl.getEmpleados = async (req, res) => {
    const empleados = await Empleado.find();
    res.json(empleados);
};

// CREAR (Corregido para leer el formulario en español)
empleadoCtrl.createEmpleado = async (req, res) => {
    try {
        const empleado = new Empleado({
            nombre: req.body.nombre,
            puesto: req.body.puesto,
            oficina: req.body.oficina,
            salario: req.body.salario
        });
        await empleado.save();
        res.json({ status: 'Empleado guardado' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// EDITAR (Corregido para leer el formulario en español)
empleadoCtrl.editEmpleado = async (req, res) => {
    const { id } = req.params;
    try {
        const actualizado = {
            nombre: req.body.nombre,
            puesto: req.body.puesto,
            oficina: req.body.oficina,
            salario: req.body.salario
        };
        await Empleado.findByIdAndUpdate(id, { $set: actualizado }, { new: true });
        res.json({ status: 'Empleado actualizado' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Eliminar y obtener uno solo se quedan igual...
empleadoCtrl.getEmpleado = async (req, res) => {
    const empleado = await Empleado.findById(req.params.id);
    res.json(empleado);
};

empleadoCtrl.deleteEmpleado = async (req, res) => {
    await Empleado.findByIdAndDelete(req.params.id);
    res.json({ status: 'Empleado eliminado' });
};

module.exports = empleadoCtrl;