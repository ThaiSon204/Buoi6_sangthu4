const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    fullName: { type: String, default: "" },
    avatarUrl: { type: String, default: "https://i.sstatic.net/l60Hf.png" }, // Bỏ đoạn &quot; dư thừa trong đề đi
    status: { type: Boolean, default: false },
    role: { type: mongoose.Schema.Types.ObjectId, ref: 'Role' }, // Tham chiếu đến bảng Role
    loginCount: { type: Number, default: 0, min: 0 },
    isDeleted: { type: Boolean, default: false } // Trường này bắt buộc phải có để làm chức năng Xoá mềm (Soft Delete)
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);