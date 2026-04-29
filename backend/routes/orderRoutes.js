const express = require('express');
const router = express.Router();
const Cart = require('../models/cartModel');
const Product = require('../models/productModel')
const Order = require('../models/orderModel')
const User = require('../models/userModel')
const {verifyToken, isAdmin} = require('../middleware/authMiddleware')

//place order

router.post('/orders-Collection',verifyToken, async(req,res) => {
    try{
        const {name, address, mobileNumber, productId} = req.body;
        if(productId){
            const product = await Product.findById(productId);
            if(!product){
                return res.status(404).json({message : "product not found"});
            }
            const order = new Order({
                userId : req.user.id,
                products : [{productId : product._id,quantity :  1}],
                totalAmount : product.price,
                name,
                address,
                mobileNumber,
            });
            await order.save();

            return res.json({message : 'order placed successfully'});
        }
        const cart = await Cart.findOne({userId : req.user.id}).populate({
            path : 'products.productId',
            model : Product
        });
        if(!cart || cart.products.length === 0){
            return res.json({message : 'cart is empty'})
        }

        // calculate total

        let total = 0;
        cart.products.forEach(item => {
            total += item.productId.price*item.quantity;
        });

        const order = new Order({
            userId : req.user.id,
            products : cart.products,
            totalAmount : total,
            address,
            mobileNumber,
            name,
            status: 'Processing'
        });

        await order.save();

        //clear chat

        cart.products = [];
        await cart.save();

        res.json({message : 'order placed successfully'})

    }
    catch(err){
        console.log(err);
        res.status(500).json({message : err.message})
    }
})

// get orders

router.get('/', verifyToken, async(req,res) => {
    try{
        const orders = await Order.find({userId : req.user.id});
        
        //manually populate product details since thery're in different databases
        
        const populatedOrders = await Promise.all(orders.map(async(order) => {
            const populatedProducts = await Promise.all(order.products.map(async(item) => {
                try{
                    const product = await Product.findById(item.productId);
                    return {...item.toObject(), productId : product || {name : 'product not found', price : 0, image : null}
                };
                }catch(err){
                    console.log(`error fetching product ${item.productId}:`, err);
                    return {...item.toObject(),
                                productId :{name : 'product not found', price : 0, image : null}
                    };   
                }
            })
        );
        return {...order.toObject(), 
            products : populatedProducts
        };
        })
    );
    res.json(populatedOrders);
    }
    catch(err){
        console.log(err);
        res.status(500).json({message : err.message})
    }
})

router.get('/admin/all', verifyToken, async(req,res) => {
    try{
        const orders = await Order.find()
        //user populate
        .populate({
            path : 'userId',
            model : User,
            select : 'name'
        })
        
        //proudct populate
        .populate({
            path : 'products.productId',
            model : Product,
        });
        res.json(orders);
    }
    catch(err){
        console.log(err);
        res.status(500).json({message : err.message})
    }
})

//update delivery status

router.put('/admin/status/:id', verifyToken, async(req,res) => {
    try{
        const { status } = req.body;
        await Order.findByIdAndUpdate(req.params.id, {status});
        res.json({message : 'status updated'})
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message })
    }
})

//orders update method---

// router.put('/:id', async(req,res) => {
//     try{
//         const {name, mobileNumber, address} = req.body;
//         const id = req.params.id;
//         const updateOrder = await Order.findByIdAndUpdate(id, { name, mobileNumber, address })
//         if (!updateOrder) {
//             res.status(404).json({ message: "Order Not Found" })
//         }
//         res.json(updateOrder)
//     }
//     catch (error) {
//         console.log(error);
//         res.status(500).json({ message: error.message })
//     }

// })

// order deleting method

router.delete('/:id', async (req, res) => {
    try {
        const id = req.params.id;
        await Order.findByIdAndDelete(id);
        res.status(204).end();
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message })
    }
})

module.exports = router;

