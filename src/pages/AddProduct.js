import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import '../style/Form.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function AddProduct() {
    const [name, setName] = useState('');
    const [category, setCategory] = useState('');
    const [refrence, setRefrence] = useState('');
    const [brand, setBrand] = useState('');
    const [purchasePrice, setPurchasePrice] = useState('');
    const [sellingPrice, setSellingPrice] = useState('');
    const [quantity, setQuantity] = useState('');
    const [description, setDescription] = useState('');
    const [image, setImage] = useState('');

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const productData = {
            name,
            category,
            refrence,
            brand,
            purchasePrice: Number(purchasePrice),
            sellingPrice: Number(sellingPrice),
            quantity: Number(quantity),
            description,
            image
        };

        try {
            await axios.post('http://localhost:8000/api/product/add-product', productData);
            alert('Produit ajouté avec succès !');
            navigate('/products'); // retour à la liste des produits
        } catch (error) {
            console.error('Erreur lors de l’ajout du produit:', error);
            alert('Erreur lors de l’ajout du produit');
        }
    };

    return (
        <div className="dashboard">
            <Sidebar />
            <div className="dashboard-content">
                <Navbar />
                <h1>Ajouter Produit</h1>

                <form className="form-container" onSubmit={handleSubmit}>
                    <input type="text" placeholder="Nom" value={name} onChange={e => setName(e.target.value)} required />
                    <input type="text" placeholder="Catégorie" value={category} onChange={e => setCategory(e.target.value)} required />
                    <input type="text" placeholder="Référence" value={refrence} onChange={e => setRefrence(e.target.value)} required />
                    <input type="text" placeholder="Marque" value={brand} onChange={e => setBrand(e.target.value)} />
                    <input type="number" placeholder="Prix d'achat" value={purchasePrice} onChange={e => setPurchasePrice(e.target.value)} required />
                    <input type="number" placeholder="Prix de vente" value={sellingPrice} onChange={e => setSellingPrice(e.target.value)} required />
                    <input type="number" placeholder="Quantité" value={quantity} onChange={e => setQuantity(e.target.value)} required />
                    <textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} required />
                    <input type="text" placeholder="URL Image" value={image} onChange={e => setImage(e.target.value)} />

                    <button type="submit">Ajouter</button>
                    <button type="button" onClick={() => navigate('/products')}>Annuler</button>
                </form>
            </div>
        </div>
    );
}

export default AddProduct;
