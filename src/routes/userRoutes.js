const express = require('express');
const router = express.Router();

// Rutal temporal (mientras desarrollamos)
router.get('/', (req, res) => {
    res.json({ message: 'Ruta de usuarios - En desarrollo' });
});

// Resgistro temporal
router.post('/register', (req, res) => {
    res.json({ message: 'Registro de usuario - En desarrollo' });
});

// Login temporal
router.post('/login', (req, res) => {
    res.json({ message: 'Login de usuario - En desarrollo' });
});

module.exports = router;