const express = require('express'); 
const router = express.Router(); 
const Product = require('../models/Product'); const { protect, admin } = require('../middleware/authMiddleware'); const cloudinary = require('../config/cloudinary');
const multer = require('multer'); const upload = multer({ dest: 'uploads/' });

router.get('/', async (req, res) => { const products = await Product.find({}); res.json(products); }); 
router.get('/:id', async (req, res) => { const product = await Product.findById(req.params.id); if (product) res.json(product); else res.status(404).json({ message: 'Product not found' }); });  
router.post('/', protect, admin, upload.single('image'), async (req, res) => {   try {
    const result = await cloudinary.uploader.upload(req.file.path);     const product = new Product({       name: req.body.name,       description: req.body.description,       price: req.body.price,       image: result.secure_url,       category: req.body.category,       stock: req.body.stock     });     const created = await product.save();
   res.status(201).json(created);   } catch (error) {     res.status(500).json({ message: error.message });   } });  
   router.put('/:id', protect, admin, async (req, res) => {   const product = await Product.findById(req.params.id);   if (product) {     product.name = req.body.name || product.name;     product.price = req.body.price || product.price;  
    const updated = await product.save();     res.json(updated);   } else {     res.status(404).json({ message: 'Product not found' });   } });  
     
    router.delete('/:id', protect, admin, async (req, res) => {   const product = await Product.findById(req.params.id);   if (product) {     await product.remove();     res.json({ message: 'Product removed' });   } else {     res.status(404).json({ message: 'Product not found' });   } });  module.exports = router;  
    
