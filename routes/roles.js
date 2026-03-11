var express = require('express');
var router = express.Router();
const Role = require('../schemas/roles');
const User = require('../schemas/users');

// CÂU 1: CRUD cơ bản cho Role
router.post('/', async (req, res) => {
    try {
        const role = new Role(req.body);
        await role.save();
        res.status(201).json(role);
    } catch (error) { res.status(400).json({ error: error.message }); }
});

router.get('/', async (req, res) => {
    try {
        const roles = await Role.find({ isDeleted: { $ne: true } }); 
        res.status(200).json(roles);
    } catch (error) { res.status(500).json({ error: error.message }); }
});

router.put('/:id', async (req, res) => {
    try {
        const updatedRole = await Role.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json(updatedRole);
    } catch (error) { res.status(400).json({ error: error.message }); }
});

// Xoá mềm Role
router.delete('/:id', async (req, res) => {
    try {
        await Role.findByIdAndUpdate(req.params.id, { isDeleted: true });
        res.status(200).json({ message: "Đã xoá mềm Role" });
    } catch (error) { res.status(500).json({ error: error.message }); }
});

// CÂU 4: Lấy tất cả user có role là id truyền vào (GET /roles/:id/users)
router.get('/:id/users', async (req, res) => {
    try {
        // Tìm các user có trường role khớp với id truyền vào, và chưa bị xoá
        const users = await User.find({ role: req.params.id, isDeleted: false }).populate('role');
        res.status(200).json(users);
    } catch (error) { res.status(500).json({ error: error.message }); }
});

module.exports = router;