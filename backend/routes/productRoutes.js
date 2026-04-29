const express = require('express');
const router = express.Router();
const multer = require('multer');
const Products = require('../models/productModel');

const storage = multer.memoryStorage();
const upload = multer({storage : storage, limits : {fileSize : 5* 1024 *1024}})

//product post method

router.post('/', upload.single('image'), async(req,res) => {
    try {
        const base64 = req.file.buffer.toString("base64");
        const newProduct = new Products({
            image : base64,
            name : req.body.name,
            description : req.body.description,
            price : req.body.price,
            actualPrice : req.body.actualPrice
        });
        await newProduct.save();
        console.log(newProduct)
        res.json({success : true, message : "product uploaded successfully"})
    }
    catch(err){
        console.log(err);
        res.status(500).json({msg : err.msg})
    }
})

//product get method

router.get('/', async(req,res) => {
    try{
        const products = await Products.find();
        res.json(products);
    }
    catch(error){
        console.log(error);
        res.status(500).json({msg : error.msg}) 
    }
})

//product update method
router.put('/:id', upload.single("image"), async(req,res) => {
    try {
        const {image, name, description, price, actualPrice} = req.body;
        const updateData = {image,name, description, price, actualPrice}
        if(req.file){
            updateData.image = req.file.buffer.toString("base64");
        }
        const id = req.params.id
        const updateProduct = await Products.findByIdAndUpdate(id, updateData, {new : true});

        if(!updateProduct) {
            res.status(404).json({message : 'product not found'})
        }
        res.json({message : 'product update successfully'}, updateProduct)
    }
    catch(error) {
        console.log(error);
        res.status(500).json({message : error.message})
    }
})

//product delete method

router.delete('/:id', async(req,res) => {
    try {
        const id = req.params.id;
        await Products.findByIdAndDelete(id);
        res.status(204).end();
    }
    catch(err){
        console.log(err);
        res.status(500).json({msg : err.msg})
        
    }
})

//search product

router.get("/search", async(req,res) => {
    try{
        const {q} =req.query;
        const products = await Products.find({
            name : {$regex : q, $options : "i"}
        });
        res.json(products);
    }
    catch(err){
        res.status(500).json({message : err.message});
    }
})

module.exports = router;