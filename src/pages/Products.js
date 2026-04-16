import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import '../style/Products.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Products() {
    const [products, setProducts] = useState([]);
    const navigate = useNavigate();

    const handleDelete = async (id) => {
        if (window.confirm("Voulez-vous vraiment supprimer ce produit ?")) {
            try {
                await axios.delete(`http://localhost:8000/api/product/delete-product/${id}`);
                alert("Produit supprimé avec succès !");
                setProducts(prevProducts => prevProducts.filter(product => product._id !== id));
            } catch (error) {
                console.error("Erreur lors de la suppression :", error);
                alert("Erreur lors de la suppression");
            }
        }
    };

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get('http://localhost:8000/api/product/get-all-products');
                // Inverser l'ordre pour afficher les plus récents en premier
                setProducts(response.data.reverse());
            } catch (error) {
                console.error('Erreur lors du chargement des produits :', error);
            }
        };

        fetchProducts();
    }, []);

    return (
        <div className="dashboard">
            <Sidebar />
            <div className="dashboard-content">
                <Navbar />
                <h1>Produits</h1>

                <button className="add-btn" onClick={() => navigate('/add-product')}>
                    Ajouter Produit
                </button>

                <table className="products-table">
                    <thead>
                    <tr>
                        <th>Image</th>
                        <th>Nom</th>
                        <th>Description</th>
                        <th>Prix</th>
                        <th>Actions</th>
                    </tr>
                    </thead>
                    <tbody>
                    {products.length === 0 ? (
                        <tr>
                            <td colSpan="5">Chargement des produits...</td>
                        </tr>
                    ) : (
                        products.map(product => (
                            <tr key={product._id}>
                                <td>
                                    {product.image ? (
                                        <img src={product.image} alt={product.name} className="product-image" />
                                    ) : 'Pas d\'image'}
                                </td>
                                <td>{product.name}</td>
                                <td>{product.description}</td>
                                <td>{product.sellingPrice} TND</td>
                                <td>
                                    <button
                                        className="edit-btn"
                                        onClick={() => navigate('/edit-product', { state: product })}
                                    >
                                        Modifier
                                    </button>
                                    <button
                                        className="delete-btn"
                                        onClick={() => handleDelete(product._id)}
                                    >
                                        Supprimer
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Products;
