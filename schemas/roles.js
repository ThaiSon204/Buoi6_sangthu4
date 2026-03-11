const mongoose = require('mongoose');

const roleSchema = new mongoose.Schema({
    name: { type: String, unique: true, required: true },
    description: { type: String, default: "" }
}, { timestamps: true }); // Tự động tạo timestamp

module.exports = mongoose.model('Role', roleSchema);