import React from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import '../style/Reports.css';

function Reports() {
    const ruptureProducts = [
        { id: 1, name: 'Asus ROG Strix G16', quantity: 0 },
        { id: 2, name: 'DJI Mini 3 Pro', quantity: 0 },
        { id: 2, name: 'GoPro Hero 11', quantity: 0 },
        { id: 2, name: 'Sony PlayStation 5', quantity: 0 },
        { id: 2, name: 'MacBook Air M2', quantity: 0 },

    ];

    const topProducts = [
        { id: 1, name: 'Samsung 55" Smart TV', sold: 44 },
        { id: 2, name: 'Laptop Dell XPS 14', sold: 39 },
        { id: 1, name: 'iPhone 14 Pro', sold: 25 },
    ];

    return (
        <div className="dashboard">
            <Sidebar />
            <div className="dashboard-content">
                <Navbar />
                <h1>Rapports</h1>

                <h3>Produits en rupture</h3>
                <table className="reports-table">
                    <thead>
                    <tr>
                        <th>Produit</th>
                        <th>Quantité</th>
                    </tr>
                    </thead>
                    <tbody>
                    {ruptureProducts.map(item => (
                        <tr key={item.id}>
                            <td>{item.name}</td>
                            <td>{item.quantity}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>

                <h3>Produits les plus vendus</h3>
                <table className="reports-table">
                    <thead>
                    <tr>
                        <th>Produit</th>
                        <th>Ventes</th>
                    </tr>
                    </thead>
                    <tbody>
                    {topProducts.map(item => (
                        <tr key={item.id}>
                            <td>{item.name}</td>
                            <td>{item.sold}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>

            </div>
        </div>
    );
}

export default Reports;
