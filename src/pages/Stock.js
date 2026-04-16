import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import '../style/Stock.css';
import axios from 'axios';

function Stock() {
    const [stock, setStock] = useState([]);

    useEffect(() => {
        const fetchStock = async () => {
            try {
                const response = await axios.get('http://localhost:8000/api/product/get-stock');
                // on garde seulement les champs nécessaires
                const mappedStock = response.data.map(p => ({
                    id: p._id,
                    name: p.name,
                    category: p.category,
                    quantity: p.quantity,
                    purchasePrice: p.purchasePrice,
                    sellingPrice: p.sellingPrice
                }));
                setStock(mappedStock);
            } catch (error) {
                console.error('Erreur lors du chargement du stock :', error);
            }
        };

        fetchStock();
    }, []);

    return (
        <div className="dashboard">
            <Sidebar />
            <div className="dashboard-content">
                <Navbar />
                <h1>Stock actuel</h1>

                <table className="stock-table">
                    <thead>
                    <tr>
                        <th>Nom</th>
                        <th>Catégorie</th>
                        <th>Quantité</th>
                        <th>Prix d'achat</th>
                        <th>Prix de vente</th>
                    </tr>
                    </thead>
                    <tbody>
                    {stock.length === 0 ? (
                        <tr><td colSpan="5">Chargement du stock...</td></tr>
                    ) : (
                        stock.map(item => (
                            <tr key={item.id}>
                                <td>{item.name}</td>
                                <td>{item.category}</td>
                                <td>{item.quantity}</td>
                                <td>{item.purchasePrice} TND</td>
                                <td>{item.sellingPrice} TND</td>
                            </tr>
                        ))
                    )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Stock;
