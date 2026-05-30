const mongoose = require('mongoose'); 
const bcrypt = require('bcryptjs'); 
const userSchema = new mongoose.Schema({ name: { type: String, required: true }, email: { type: String, required: true, unique: true }, 
     password: { type: String, required: true }, role: { type: String, enum: ['customer', 'admin'], default: 'customer' } }, 
      { timestamps: true }); // Hash password before saving userSchema.pre('save', async function (next) { if (!this.isModified('password')) return next(); const salt = await bcrypt.genSalt(10); this.password = await bcrypt.hash(this.password, salt); next(); }); 




// Method to compare entered password with hashed one
userSchema.methods.matchPassword = async function (enteredPassword) { return await bcrypt.compare(enteredPassword, this.password); }; module.exports = mongoose.model('User', userSchema); 
models/Product.js javascript const mongoose = require('mongoose');  
const productSchema = new mongoose.Schema({ name: { type: String, required: true }, description: { type: String }, price: { type: Number, required: true }, image: { type: String }, 
// Cloudinary URL
 category: { type: String }, stock: { type: Number, default: 0 } }, { timestamps: true }); module.exports = mongoose.model('Product', productSchema); models/Cart.js javascript const mongoose = require('mongoose'); const cartItemSchema = new mongoose.Schema({ product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true }, quantity: { type: Number, required: true, default: 1 } }); const cartSchema = new mongoose.Schema({ user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true }, items: [cartItemSchema] 
}, { timestamps: true }); module.exports = mongoose.model('Cart', cartSchema); 