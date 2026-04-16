import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../style/Navbar.css';

function Navbar() {
    const navigate = useNavigate();

    const handleLogout = () => {
        // Ici tu peux ajouter la suppression du token ou de l'état d'authentification si nécessaire
        navigate('/'); // redirige vers la page Login
    }

    return (
        <nav className="navbar">
            <div className="navbar-left">
                <h2>LAB-IT Stock</h2>
            </div>
            <div className="navbar-right">
                <span>Admin</span>
                <button className="logout-btn" onClick={handleLogout}>
                    Déconnexion
                </button>
            </div>
        </nav>
    );
}

export default Navbar;
