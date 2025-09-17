const mongoose = require('mongoose');
require('dotenv').config();

const Category = require('./models/Category');
const Subcategory = require('./models/Subcategory');
const Item = require('./models/Item');

const seedData = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  // Clear existing data
  await Item.deleteMany({});
  await Subcategory.deleteMany({});
  await Category.deleteMany({});

  console.log('Cleared database.');

  // Create Categories
  const electronics = await Category.create({ name: 'Electronics' });
  const clothing = await Category.create({ name: 'Clothing' });
  const books = await Category.create({ name: 'Books' });
  console.log('Categories created.');

  // Create Subcategories
  const phones = await Subcategory.create({ name: 'Smartphones', category: electronics._id });
  const laptops = await Subcategory.create({ name: 'Laptops', category: electronics._id });
  const shirts = await Subcategory.create({ name: 'Shirts', category: clothing._id });
  const pants = await Subcategory.create({ name: 'Pants', category: clothing._id });
  const fiction = await Subcategory.create({ name: 'Fiction', category: books._id });
  console.log('Subcategories created.');

  // Create Items
  await Item.create([
    { name: 'Galaxy S25', description: 'Latest flagship phone', category: electronics._id, subcategory: phones._id },
    { name: 'Pixel 10', description: 'Googles newest phone', category: electronics._id, subcategory: phones._id },
    { name: 'MacBook Pro', description: 'Powerful laptop for professionals', category: electronics._id, subcategory: laptops._id },
    { name: 'T-Shirt', description: 'Comfortable cotton t-shirt', category: clothing._id, subcategory: shirts._id },
    { name: 'Jeans', description: 'Stylish blue jeans', category: clothing._id, subcategory: pants._id },
    { name: 'The Great Gatsby', description: 'A classic novel', category: books._id, subcategory: fiction._id },
  ]);
  console.log('Items created.');
  
  mongoose.connection.close();
};

seedData().catch(console.error);