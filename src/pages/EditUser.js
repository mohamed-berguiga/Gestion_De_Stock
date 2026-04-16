import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import '../style/Form.css';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

function EditUser() {
    const navigate = useNavigate();
    const location = useLocation();

    // Récupérer l'utilisateur depuis le state passé par la navigation
    const user = location.state || {
        firstName: '',
        lastName: '',
        email: '',
        numTel: ''
    };

    const [firstName, setFirstName] = useState(user.firstName);
    const [lastName, setLastName] = useState(user.lastName);
    const [email, setEmail] = useState(user.email);
    const [numTel, setNumTel] = useState(user.numTel);

    const handleSave = async (e) => {
        e.preventDefault();



        try {
            await axios.patch('http://localhost:8000/api/userData/edit-data', {
                currentEmail: user.email,   // l'email actuel pour trouver l'utilisateur
                email,
                firstName,
                lastName,
                numTel
            });
            alert('Utilisateur modifié avec succès !');
            navigate('/users'); // Retour à la liste
        } catch (error) {
            console.error('Erreur lors de la modification de l’utilisateur:', error);
            alert('Erreur lors de la modification');
            console.log(error);
        }
    };

    return (
        <div className="dashboard">
            <Sidebar />
            <div className="dashboard-content">
                <Navbar />
                <h1>Modifier Utilisateur</h1>

                <form className="form-container" >
                    <input
                        type="text"
                        placeholder="Nom"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        required
                    />
                    <input
                        type="text"
                        placeholder="Prénom"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="number"
                        placeholder="Numéro"
                        value={numTel}
                        onChange={(e) => setNumTel(e.target.value)}
                    />

                    <button type="submit"  onClick={(handleSave)}>Sauvegarder</button>
                    <button type="button" onClick={() => navigate('/users')}>Annuler</button>
                </form>
            </div>
        </div>
    );
}

export default EditUser;
