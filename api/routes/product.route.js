const productController = require('../controllers/product.controller');
const express = require('express')
const router = express.Router()




router.get('/get-all-products', productController.getAllProducts)
router.get('/get-stock', productController.getStock)
router.patch('/edit-product',productController.editProduct)
router.get('/get-totale-products', productController.getTotalProducts)
router.post("/add-product", productController.addProduct);
router.delete("/delete-product/:id",productController.deleteProduct);

module.exports = router;