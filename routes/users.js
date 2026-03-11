var express = require('express');
var router = express.Router();
const User = require('../schemas/users');

// CÂU 1: C - Tạo mới User
router.post('/', async (req, res) => {
    try {
        const newUser = new User(req.body);
        const savedUser = await newUser.save();
        res.status(201).json(savedUser);
    } catch (error) { res.status(400).json({ error: error.message }); }
});

// CÂU 1: R - Lấy danh sách (Có query username kiểu includes)
router.get('/', async (req, res) => {
    try {
        let query = { isDeleted: false }; // Chỉ lấy những user chưa bị xoá mềm
        if (req.query.username) {
            // Dùng $regex để tìm kiếm chuỗi con (includes), 'i' để không phân biệt hoa thường
            query.username = { $regex: req.query.username, $options: 'i' }; 
        }
        const users = await User.find(query).populate('role');
        res.status(200).json(users);
    } catch (error) { res.status(500).json({ error: error.message }); }
});

// CÂU 1: R - Lấy 1 User theo ID
router.get('/:id', async (req, res) => {
    try {
        const user = await User.findOne({ _id: req.params.id, isDeleted: false }).populate('role');
        if(!user) return res.status(404).json({ message: "Không tìm thấy user" });
        res.status(200).json(user);
    } catch (error) { res.status(500).json({ error: error.message }); }
});

// CÂU 1: U - Cập nhật User
router.put('/:id', async (req, res) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json(updatedUser);
    } catch (error) { res.status(400).json({ error: error.message }); }
});

// CÂU 1: D - Xoá mềm User (Chỉ đổi isDeleted thành true)
router.delete('/:id', async (req, res) => {
    try {
        const deletedUser = await User.findByIdAndUpdate(req.params.id, { isDeleted: true }, { new: true });
        res.status(200).json({ message: "Đã xoá mềm thành công", user: deletedUser });
    } catch (error) { res.status(500).json({ error: error.message }); }
});

// CÂU 2: Chuyển status về true nếu đúng email và username
router.post('/enable', async (req, res) => {
    try {
        const { email, username } = req.body;
        const user = await User.findOneAndUpdate(
            { email: email, username: username, isDeleted: false }, 
            { status: true }, 
            { new: true }
        );
        if (!user) return res.status(404).json({ message: "Sai thông tin hoặc user không tồn tại" });
        res.status(200).json({ message: "Đã chuyển status thành true", user });
    } catch (error) { res.status(500).json({ error: error.message }); }
});

// CÂU 3: Chuyển status về false nếu đúng email và username
router.post('/disable', async (req, res) => {
    try {
        const { email, username } = req.body;
        const user = await User.findOneAndUpdate(
            { email: email, username: username, isDeleted: false }, 
            { status: false }, 
            { new: true }
        );
        if (!user) return res.status(404).json({ message: "Sai thông tin hoặc user không tồn tại" });
        res.status(200).json({ message: "Đã chuyển status thành false", user });
    } catch (error) { res.status(500).json({ error: error.message }); }
});

module.exports = router;