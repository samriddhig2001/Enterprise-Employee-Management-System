const express = require('express');
const { login } = require('../controllers/authController');
const { getEmployees, createEmployee } = require('../controllers/employeeController');
const { verifyToken, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

router.post('/login', login);
router.get('/employees', verifyToken, getEmployees);
router.post('/employees', verifyToken, authorizeRoles('Admin'), createEmployee);

module.exports = router;
