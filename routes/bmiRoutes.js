const express = require('express');
const router = express.Router();
const {getHomePage, postCalculateBMI} = require('../controllers/bmiController');

router.get('/', getHomePage);
router.post('/calculate-bmi', postCalculateBMI);

module.exports = router;