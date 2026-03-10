const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.post('/', userController.createUser);
router.get('/', userController.getAllUsers);
router.get('/:id', userController.getUserById);
router.delete('/:id', userController.deleteUser);

router.post('/enable', userController.enableUser);
router.post('/disable', userController.disableUser);

// Yêu cầu 4: Lấy tất cả user có role là id
router.get('/roles/:id/users', userController.getUsersByRole);

module.exports = router;
