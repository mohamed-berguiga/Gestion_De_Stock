import React, { useEffect, useState } from 'react';
import '../style/Dashboard.css';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

function Dashboard() {
    const [totalProducts, setTotalProducts] = useState(0);
    const [revenue, setRevenue] = useState(0);
    const [history, setHistory] = useState([]);

    useEffect(() => {
        // Récupérer le total des produits
        const fetchTotalProducts = async () => {
            try {
                const response = await fetch("http://localhost:8000/api/product/get-totale-products");
                const data = await response.json();
                setTotalProducts(data.totalProducts);
            } catch (error) {
                console.error("Erreur total produits :", error);
            }
        };

        // Récupérer le revenu
        const fetchRevenue = async () => {
            try {
                const response = await fetch("http://localhost:8000/api/history/get-revenue");
                const data = await response.json();
                setRevenue(data.totalRevenue);
            } catch (error) {
                console.error("Erreur revenu :", error);
            }
        };

        // Récupérer l’historique des ventes
        const fetchHistory = async () => {
            try {
                const response = await fetch("http://localhost:8000/api/history/get-history");
                const data = await response.json();
                setHistory(data);
            } catch (error) {
                console.error("Erreur historique :", error);
            }
        };

        fetchTotalProducts();
        fetchRevenue();
        fetchHistory();
    }, []);

    return (
        <div className="dashboard">
            <Sidebar />
            <div className="dashboard-content">
                <Navbar />
                <div className="cards">
                    <div className="card">
                        <h3>Produits en stock</h3>
                        <p>{totalProducts}</p>
                    </div>
                    <div className="card">
                        <h3>Produits en rupture</h3>
                        <p>5</p>
                    </div>
                    <div className="card">
                        <h3>Valeur totale</h3>
                        <p>{revenue} TND</p>
                    </div>
                </div>

                <div className="recent-movements">
                    <h3>Mouvements récents</h3>
                    <table>
                        <thead>
                        <tr>
                            <th>Produit</th>
                            <th>Quantité vendue</th>
                            <th>Prix unitaire</th>
                            <th>Date</th>
                        </tr>
                        </thead>
                        <tbody>
                        {history.length > 0 ? (
                            history.map((item) => (
                                <tr key={item._id}>
                                    <td>{item.product?.name || "Produit supprimé"}</td>
                                    <td>{item.quantitySold}</td>
                                    <td>{item.product?.sellingPrice} TND</td>
                                    <td>{new Date(item.soldAt).toLocaleDateString("fr-FR")}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4">Aucun mouvement récent</td>
                            </tr>
                        )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
