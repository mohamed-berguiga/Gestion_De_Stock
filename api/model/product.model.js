const mongoose = require('mongoose')


const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        required: true,
    },
    refrence: {
        type: String,
        required: true,
        unique: true
    },
    brand: {
        type: String,
        // required:true,
    },
    supplier: {
        type: Number,
        // required:true,
    },
    purchasePrice: {
        type: Number,
        required: true
    },
    sellingPrice: {
        type: Number,
        required: true,
    },
    quantity: {
        type: Number,
        required: true,
    },
     description: {
        type: String,
        required: true,
    },
     image: {
        type: String,
        //required: true,
    },

}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);

module.exports = Product ;
