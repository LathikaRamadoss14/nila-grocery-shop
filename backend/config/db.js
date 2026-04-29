const mongoose = require('mongoose');

// user database

const userDB = mongoose.createConnection('mongodb://localhost:27017/user-details')
userDB.on('connected', () => {
    console.log('user db connected successfully');
    
})
userDB.on('error', (error) => {
    console.log(error);
    
})


//products database

const productDB = mongoose.createConnection('mongodb://localhost:27017/products-details')
productDB.on('connected', () => {
    console.log('product DB Connected successfully');
    
})
productDB.on('error', (error) => {
    console.log(error);
    
})

//cart database

const cartDB = mongoose.createConnection('mongodb://localhost:27017/cartdb')
cartDB.on('connected', () => {
    console.log('Cart DB conneccted successfully');
    
})
cartDB.on('error', (error) => {
    console.log(error);
    
})

//orders database 
const orderDB = mongoose.createConnection('mongodb://localhost:27017/orders-details')
orderDB.on('connected', () => {
    console.log('order DB connected successfully');
    
})
orderDB.on('error', (error) => {
    console.log(error);
    
})

module.exports = {userDB, productDB, orderDB, cartDB}