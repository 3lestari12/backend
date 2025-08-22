const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.post('/', userController.createUser);       // tambah user baru
router.get('/', userController.getUsers);          // lihat semua user
router.get('/:id', userController.getUserById);    // lihat user by id
router.put('/:id', userController.updateUser);     // edit user
router.delete('/:id', userController.deleteUser);  // hapus user

module.exports = router;
