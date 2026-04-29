const express = require('express');
const router = express.Router();
const Cart = require('../models/cartModel');
const Product = require('../models/productModel')
const {verifyToken, isAdmin} = require('../middleware/authMiddleware')

//Add to cart 

router.post('/add', verifyToken, async(req,res) => {
    try{
        const {productId} = req.body

        if(!productId){
            return res.status(400).json({message : 'Product ID missing'});
        }
        const userId = req.user.id
        let cart = await Cart.findOne({userId});

        // create cart 

        if(!cart) {
            cart = new Cart({userId, products : [{productId, quantity : 1}]
            });
        }else{

            //check existing product

            const item = cart.products.find((p) => 
            p.productId && p.productId.toString() === productId);

            if(item) {
                item.quantity += 1;
            }else{
                cart.products.push({productId, quantity : 1});
            }
        }
        await cart.save();
        res.json({message : 'Addes to cart successfully'})
    }
    catch(err){
        console.log(err);
        res.status(500).json({message : 'Server error'});
        
    }
});

//get cart

router.get('/', verifyToken, async(req,res) => {
    try{
        const cart = await Cart.findOne({userId : req.user.id})
        if(!cart){
            return res.json({products : []})
        }

        //manual populate

        const updatedProducts = await Promise.all(cart.products.map(async(item) => {
            const product = await Product.findById(item.productId)

            return {
                productId : product,
                quantity : item.quantity
            }
        }))
        res.json({products : updatedProducts})
    }
    catch(err){
        res.status(500).json({message : err.message});
    }
})

router.put('/update', verifyToken, async (req,res) => {
    try{
        const {productId, type} = req.body;

        const cart = await Cart.findOne({
            userId : req.user.id
        });
        if(!cart) {
            return res.status(400).json({message : 'Cart not found'})
        }

        const item = cart.products.find((p) => p.productId.toString() === productId);
        if(!item) {
            return res.status(400).json({message : 'Product not found in cart'})
        }

        //logic

        if(type === 'inc'){
            item.quantity += 1
        }
        else if(type === 'dec') {
            if(item.quantity > 1){
                item.quantity -= 1
            }else{

                //remove item if quantity becomes 0

                cart.products = cart.products.filter((p) => p.productId.toString() !== productId);
            }
        }
        await cart.save();
        res.json({message : 'quantity updated'})
    }
    catch(err){
        console.log(err);
        res.status(500).json({message : err.message})
        
    }
})

router.delete('/remove/:id', verifyToken, async(req,res) => {
    try{
        const userId = req.user.id;
        const productId = req.params.id;

        const cart = await Cart.findOne({userId})

        if(!cart) {
            return res.status(400).json({message : 'cart not found'})
        }

        // filter remove

        cart.products = cart.products.filter((item) => item.productId.toString() !== productId)
        await cart.save();
        res.json({message : 'item removed successfully'})
    }
    catch(err){
        res.status(500).json({message : err.message})
    }
})

module.exports = router;