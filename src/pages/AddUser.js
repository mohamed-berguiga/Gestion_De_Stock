import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import '../style/Form.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function AddUser() {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [numTel, setNumTel] = useState('');

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const userData = {
            firstName,
            lastName,
            email,
            numTel: Number(numTel)
        };

        try {
            await axios.post('http://localhost:8000/api/userData/add-user', userData);
            alert('Utilisateur ajouté avec succès !');
            navigate('/users'); // retour à la liste des utilisateurs
        } catch (error) {
            console.error('Erreur lors de l’ajout de l’utilisateur:', error);
            alert('Erreur lors de l’ajout de l’utilisateur');
        }
    };

    return (
        <div className="dashboard">
            <Sidebar />
            <div className="dashboard-content">
                <Navbar />
                <h1>Ajouter Utilisateur</h1>

                <form className="form-container" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Prénom"
                        value={firstName}
                        onChange={e => setFirstName(e.target.value)}
                        required
                    />
                    <input
                        type="text"
                        placeholder="Nom"
                        value={lastName}
                        onChange={e => setLastName(e.target.value)}
                        required
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="number"
                        placeholder="Numéro de téléphone"
                        value={numTel}
                        onChange={e => setNumTel(e.target.value)}
                    />

                    <button type="submit">Ajouter</button>
                    <button type="button" onClick={() => navigate('/users')}>Annuler</button>
                </form>
            </div>
        </div>
    );
}

export default AddUser;
