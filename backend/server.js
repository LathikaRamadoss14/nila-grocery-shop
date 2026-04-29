const express = require('express');
const cors = require('cors');
const app = express();

const productRoutes = require('./routes/productRoutes')
const orderRoutes = require('./routes/orderRoutes')
const authRoutes = require('./routes/authRoutes')
const cartRoutes = require('./routes/cartRoutes')

app.use(express.json({limit : '10mb'}));
app.use(cors());


//product routes
app.use('/products-menu', productRoutes)

//user routes
app.use('/auth', authRoutes)

//order routes
app.use('/orders-Collection', orderRoutes)

//cart routes
app.use('/cart', cartRoutes)


const PORT = 3000;
app.listen(PORT, () => {
    console.log(`server listening to ${PORT}`);
    
})