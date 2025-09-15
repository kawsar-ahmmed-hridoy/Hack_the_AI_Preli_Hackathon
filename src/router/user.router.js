const express = require('express');
const {login,CreateAccount} = require('../controller/voter.controller');

const router = express.Router();

router.post('/login', login);

module.exports = router;