const express = require('express');
const router = express.Router();
const Category = require('../models/Category');
const Subcategory = require('../models/Subcategory');

// GET all categories with their subcategories
router.get('/', async (req, res) => {
  try {
    const categories = await Category.find();
    const categoriesWithSubcategories = await Promise.all(
      categories.map(async (category) => {
        const subcategories = await Subcategory.find({ category: category._id });
        return { ...category.toObject(), subcategories };
      })
    );
    res.json(categoriesWithSubcategories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;