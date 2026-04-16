import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../style/Sidebar.css';

function Sidebar() {
    const location = useLocation(); // pour savoir sur quelle page on est

    return (
        <div className="sidebar">
            <h3 id="menu">Menu</h3>
            <ul>
                <li className={location.pathname === '/dashboard' ? 'active' : ''}>
                    <Link to="/dashboard">Dashboard</Link>
                </li>
                <li className={location.pathname === '/products' ? 'active' : ''}>
                    <Link to="/products">Produits</Link>
                </li>
                <li className={location.pathname === '/stock' ? 'active' : ''}>
                    <Link to="/stock">Stock</Link>
                </li>
                <li className={location.pathname === '/users' ? 'active' : ''}>
                    <Link to="/users">Utilisateurs</Link>
                </li>
                <li className={location.pathname === '/reports' ? 'active' : ''}>
                    <Link to="/reports">Rapports</Link>
                </li>
            </ul>
        </div>
    );
}

export default Sidebar;
