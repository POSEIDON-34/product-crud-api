const express = require('express');
const { randomUUID } = require('crypto');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// In-memory storage
let products = [];


// Home route
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to the Product CRUD API',
        availableRoutes: [
            'POST /api/products',
            'GET /api/products',
            'GET /api/products/:id',
            'PATCH /api/products/:id',
            'DELETE /api/products/:id'
        ]
    });
});


// Create a product
app.post('/api/products', (req, res) => {
    const { name, price, description } = req.body;

    if (!name || price === undefined || !description) {
        return res.status(400).json({
            message: 'Please provide name, price and description'
        });
    }

    if (
        typeof name !== 'string' ||
        typeof description !== 'string' ||
        typeof price !== 'number' ||
        !Number.isFinite(price) ||
        price < 0 ||
        !name.trim() ||
        !description.trim()
    ) {
        return res.status(400).json({
            message: 'Please enter valid product details'
        });
    }

    const newProduct = {
        id: randomUUID(),
        name: name.trim(),
        price: price,
        description: description.trim()
    };

    products.push(newProduct);

    res.status(201).json({
        message: 'Product created successfully',
        product: newProduct
    });
});


// Get all products
app.get('/api/products', (req, res) => {
    res.status(200).json({
        message: 'All products retrieved successfully',
        products: products
    });
});


// Get a single product by ID
app.get('/api/products/:id', (req, res) => {
    const productId = req.params.id;

    const product = products.find((item) => item.id === productId);

    if (!product) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    res.status(200).json({
        message: 'Product found successfully',
        product: product
    });
});


// Update a product
app.patch('/api/products/:id', (req, res) => {
    const productId = req.params.id;

    const product = products.find((item) => item.id === productId);

    if (!product) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    const { name, price, description } = req.body;

    if (
        name === undefined &&
        price === undefined &&
        description === undefined
    ) {
        return res.status(400).json({
            message: 'Provide at least one detail to update'
        });
    }

    if (
        (name !== undefined &&
            (typeof name !== 'string' || !name.trim())) ||

        (price !== undefined &&
            (typeof price !== 'number' ||
             !Number.isFinite(price) ||
             price < 0)) ||

        (description !== undefined &&
            (typeof description !== 'string' || !description.trim()))
    ) {
        return res.status(400).json({
            message: 'Please provide valid product details'
        });
    }

    if (name !== undefined) {
        product.name = name.trim();
    }

    if (price !== undefined) {
        product.price = price;
    }

    if (description !== undefined) {
        product.description = description.trim();
    }

    res.status(200).json({
        message: 'Product updated successfully',
        product: product
    });
});


// Delete a product
app.delete('/api/products/:id', (req, res) => {
    const productId = req.params.id;

    const productIndex = products.findIndex(
        (item) => item.id === productId
    );

    if (productIndex === -1) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    const deletedProduct = products.splice(productIndex, 1);

    res.status(200).json({
        message: 'Product deleted successfully',
        product: deletedProduct[0]
    });
});


// Handle routes that do not exist
app.use((req, res) => {
    res.status(404).json({
        message: 'Route not found'
    });
});


// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});