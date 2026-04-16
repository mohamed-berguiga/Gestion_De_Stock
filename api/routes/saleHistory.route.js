const saleHistoryController = require('../controllers/saleHistory.controller');
const express = require('express')
const router = express.Router()




router.get('/get-history', saleHistoryController.getAllSales) //// arbetha ya berguigua 
router.get('/get-revenue', saleHistoryController.getTotalRevenue)//// arbetha ya berguigua 



module.exports = router;