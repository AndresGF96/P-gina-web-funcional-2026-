const mongoose = require('mongoose');
const { Schema } = mongoose;
const bcrypt = require('bcryptjs');

const UsuarioSchema = new Schema({
    nombre: { type: String, required: true },
    email: { type: String, required: true }, // Sin unique: true para evitar bloqueos
    password: { type: String, required: true }
});

// Encriptación moderna compatible con async/await
UsuarioSchema.pre('save', async function () {
    if (!this.isModified('password')) return;

    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
    } catch (err) {
        throw err; 
    }
});

module.exports = mongoose.model('Usuario', UsuarioSchema);