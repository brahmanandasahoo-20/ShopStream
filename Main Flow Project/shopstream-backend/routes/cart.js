const express = require('express'); const router = express.Router(); const Cart = require('../models/Cart'); const { protect } = require('../middleware/authMiddleware');  
router.get('/', protect, async (req, res) => { const cart = await Cart.findOne({ user: req.user._id }).populate('items.product'); if (cart) res.json(cart); else res.json({ items: [] }); });  

router.post('/', protect, async (req, res) => { const { productId, quantity } = req.body; let cart = await Cart.findOne({ user: req.user._id }); if (!cart) {
    cart = new Cart({ user: req.user._id, items: [{ product: productId, quantity }] }); } else {
        const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);     if (itemIndex > -1) {       cart.items[itemIndex].quantity += quantity;     } else {       cart.items.push({ product: productId, quantity });     }   }   await cart.save();   res.json(cart); }); 
        router.delete('/:productId', protect, async (req, res) => {   let cart = await Cart.findOne({ user: req.user._id });   if (cart) {     cart.items = cart.items.filter(item => item.product.toString() !== req.params.productId);     await cart.save();     res.json(cart);   } else {     res.status(404).json({ message: 'Cart not found' });   } });  

module.exports = router; 
