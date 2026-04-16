const SaleHistory = require('../model/saleHistory.model');

const getAllSales = async (req, res) => {
  try {
    const sales = await SaleHistory.find()
      .populate('product', 'name reference category sellingPrice') 
      .sort({ createdAt: -1 }); 

    res.status(200).json(sales);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const getTotalRevenue = async (req, res) => {
  try {
    const result = await SaleHistory.aggregate([
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$totalPrice" }, // we assume SaleHistory has totalPrice field
        }
      }
    ]);

    res.status(200).json({ totalRevenue: result[0]?.totalRevenue || 0 });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAllSales, getTotalRevenue };
