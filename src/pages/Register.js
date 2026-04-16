import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../style/Register.css';

function Register() {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [numTel, setNumTel] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();

        // Vérifie que les champs requis sont remplis
        if (!firstName.trim() || !email.trim() || !password) {
            alert("Merci de remplir tous les champs obligatoires !");
            return;
        }

        const formData = {
            firstName: firstName.trim(),
            lastName: lastName.trim() || undefined,
            email: email.trim(),
            numTel: numTel ? Number(numTel) : undefined,
            password,
        };

        console.log("📌 Envoi au backend :", formData);

        try {
            const res = await axios.post("http://localhost:8000/api/auth/signup", formData);
            console.log(res.data);

            alert("Inscription réussie ! Veuillez vous connecter.");
            navigate("/"); // Redirection vers login
        } catch (err) {
            console.error("❌ Erreur :", err.response?.data || err.message);
            alert(err.response?.data?.message || "Erreur lors de l'inscription");
        }
    };

    return (
        <div className="register-container">
            <form className="register-form" onSubmit={handleRegister}>
                <h2>Inscription</h2>
                <input
                    type="text"
                    name="firstName"
                    placeholder="Prénom"
                    required
                    value={firstName}
                    onChange={e => setFirstName(e.target.value)}
                />
                <input
                    type="text"
                    name="lastName"
                    placeholder="Nom"
                    value={lastName}
                    onChange={e => setLastName(e.target.value)}
                />
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                />
                <input
                    type="number"
                    name="numTel"
                    placeholder="Téléphone"
                    value={numTel}
                    onChange={e => setNumTel(e.target.value)}
                />
                <input
                    type="password"
                    name="password"
                    placeholder="Mot de passe"
                    required
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                />
                <button type="submit">S'inscrire</button>
                <button type="button"  className="register-link" onClick={() => navigate("/")}>Déjà un compte ? Connexion</button>
            </form>
        </div>
    );
}

export default Register;
