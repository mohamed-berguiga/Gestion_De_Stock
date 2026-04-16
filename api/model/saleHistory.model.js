const mongoose = require('mongoose');

const saleHistorySchema = new mongoose.Schema({
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true,
    },
    quantitySold: {
        type: Number,
        required: true,
    },
    sellingPrice: {
        type: Number,
        required: true,
    },
    soldAt: {
        type: Date,
        default: Date.now,
    },
}, { timestamps: true });

const SaleHistory = mongoose.model('SaleHistory', saleHistorySchema);

module.exports = SaleHistory;
