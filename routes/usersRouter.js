const express = require('express');
const router = express.Router();
const { registeruser , loginuser } = require('../controllers/authcontroller');

router.get('/', (req, res) => {
    try {
        res.send('hi');
    }
    catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

router.post('/register', registeruser);

router.post('/login' , loginuser);

module.exports = router;
