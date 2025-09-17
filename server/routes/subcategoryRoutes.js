const express = require('express');
const router = express.Router();
const Subcategory = require('../models/Subcategory');

// GET subcategories by category ID
router.get('/:categoryId', async (req, res) => {
    try {
        const subcategories = await Subcategory.find({ category: req.params.categoryId });
        res.json(subcategories);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;