const Product = require('../model/product.model');

// Controller to fetch all products (selected fields only)
const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find(); // selects only the fields you specified
    res.status(200).json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

const getStock = async (req, res) => {
  try {
    const products = await Product.find({}, 'name category quantity purchasePrice sellingPrice'); // selects only the fields you specified
    res.status(200).json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ message: 'Server error' });
  } // add create at §!!!!!!!!!!!!!!!!!!!!!!!!!
};

const editProduct = async (req, res) => {
  try {
    const {currentName,
      purchasePrice
      , name,
                sellingPrice,
                quantity,
                description,
                category,
                brand,
                supplier,
                 } = req.body;

    if (!currentName) {
      return res.status(400).json({ message: 'Nom actuel requis pour mettre à jour' });
    }

    const updateFields = {};
    if (name) updateFields.name = name;
    if (sellingPrice) updateFields.sellingPrice = sellingPrice;
    if (quantity) updateFields.quantity = quantity;
    if (description) updateFields.description = description;
    if (name) updateFields.name = name;
    if (category) updateFields.category = category;
    if (brand) updateFields.brand = brand;
    if (supplier) updateFields.supplier = supplier;
    if (purchasePrice) updateFields.purchasePrice = purchasePrice;

    const updatedProduct = await Product.findOneAndUpdate(
      { name: currentName },     // On cherche avec le nom actuel
      { $set: updateFields },    // On modifie seulement les champs présents
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: 'Produit non trouvé' });
    }

    res.status(200).json({
      message: 'Produit mis à jour avec succès',
      updatedProduct,
    });
  } catch (error) {
    console.error('Erreur update produit:', error);
    res.status(500).json({ message: 'Erreur serveur', error });
  }
};


const getTotalProducts = async (req, res) => {
  try {
    const result = await Product.aggregate([
      {
        $group: {
          _id: null,
          totalQuantity: { $sum: "$quantity" }
        }
      }
    ]);

    const total = result.length > 0 ? result[0].totalQuantity : 0;

    res.status(200).json({ totalProducts: total });
  } catch (error) {
    res.status(500).json({ message: "Error fetching total products", error });
  }
};
const addProduct = async (req, res) => {
  try {
    const { name, category, refrence, brand, supplier, purchasePrice, sellingPrice, quantity, description, image } = req.body;

    // Vérif si la référence existe déjà
    const existingProduct = await Product.findOne({ refrence });
    if (existingProduct) {
      return res.status(400).json({ message: "Ce produit existe déjà (référence dupliquée)" });
    }

    const newProduct = new Product({
      name,
      category,
      refrence,
      brand,
      supplier,
      purchasePrice,
      sellingPrice,
      quantity,
      description,
      image
    });

    await newProduct.save();

    res.status(201).json({ message: "Produit ajouté avec succès", product: newProduct });
  } catch (error) {
    console.error("Erreur lors de l’ajout du produit:", error);
    res.status(500).json({ message: "Erreur serveur", error });
  }
};
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).json({ message: "Produit non trouvé" });
    }

    res.status(200).json({ message: "Produit supprimé avec succès" });
  } catch (error) {
    console.error("Erreur suppression produit:", error);
    res.status(500).json({ message: "Erreur serveur", error });
  }
};

module.exports = {
  getAllProducts,
  getStock,
  editProduct,
  getTotalProducts,
  addProduct,
  deleteProduct
};
