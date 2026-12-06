const mongoose = require('mongoose');

const campos = { numparte: { type: String, required: true, unique: true, trim: true } };
for (let i = 1; i <= 18; i++) {
  campos['e' + i] = { type: Number, enum: [0, 1, 2], default: 0 };
}

// Nuevos: estado de envío y firma (0 Pendiente, 1 En proceso, 2 Completo)
campos.enviado = { type: Number, enum: [0, 1, 2], default: 0 };
campos.firmado = { type: Number, enum: [0, 1, 2], default: 0 };

module.exports = mongoose.model('Ppap', new mongoose.Schema(campos, { timestamps: true }), 'ppap');