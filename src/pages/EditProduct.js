import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import '../style/Form.css';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

function EditProduct() {
    const navigate = useNavigate();
    const location = useLocation();

    // Produit passé depuis la liste via navigate
    const product = location.state || {
        name: '',
        sellingPrice: '',
        quantity: '',
        description: '',
        category: '',
        brand: '',
        purchasePrice:'',
    };

    const [name, setName] = useState(product.name);
    const [sellingPrice, setPrice] = useState(product.sellingPrice);
    const [purchasePrice, setpurchasePrice] = useState(product.purchasePrice);

    const [quantity, setQuantity] = useState(product.quantity);
    const [description, setDescription] = useState(product.description);
    const [category, setCategory] = useState(product.category);
    const [brand, setBrand] = useState(product.brand);
    const handleSave = async (e) => {
        e.preventDefault();

        try {
            await axios.patch('http://localhost:8000/api/product/edit-product', {
                currentName: product.name,   // Nom actuel du produit (pour le trouver dans la DB)
                name,
                sellingPrice,
                quantity,
                description,
                category,
                brand,
                purchasePrice
            });

            alert('Produit modifié avec succès !');
            navigate('/products'); // retour à la liste
        } catch (error) {
            console.error('Erreur lors de la modification du produit:', error);
            alert('Erreur lors de la modification');
        }
    };

    return (
        <div className="dashboard">
            <Sidebar />
            <div className="dashboard-content">
                <Navbar />
                <h1>Modifier Produit</h1>

                <form className="form-container">
                    <input
                        type="text"
                        placeholder="Nom du produit"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                    <input
                        type="number"
                        placeholder="Prix"
                        value={sellingPrice}
                        onChange={(e) => setPrice(e.target.value)}
                        required
                    />
                    <input
                        type="number"
                        placeholder="purchasePrice"
                        value={purchasePrice}
                        onChange={(e) => setpurchasePrice(e.target.value)}
                    />
                    <input
                        type="number"
                        placeholder="Quantité"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        required
                    />
                    <input
                        type="text"
                        placeholder="Description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Catégorie"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Marque"
                        value={brand}
                        onChange={(e) => setBrand(e.target.value)}
                    />


                    <button type="submit" onClick={handleSave}>Sauvegarder</button>
                    <button type="button" onClick={() => navigate('/products')}>Annuler</button>
                </form>
            </div>
        </div>
    );
}

export default EditProduct;
