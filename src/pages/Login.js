import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../style/Login.css';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate(); // hook pour navigation

    const handleLogin = async (e) => {
        e.preventDefault();

        if (!email || !password) {
            alert("Merci de remplir tous les champs !");
            return;
        }

        try {
            // Envoi des données au backend
            const res = await axios.post("http://localhost:8000/api/auth/signin", { email, password });

            // Le backend renvoie le token si tout va bien
            const { token } = res.data;
            console.log("Token reçu :", token);

            // Tu peux le stocker dans le localStorage pour les prochaines requêtes
            localStorage.setItem("token", token);

            // Redirection vers le dashboard
            navigate('/dashboard');
        } catch (err) {
            console.error("Erreur login :", err.response?.data || err.message);
            alert(err.response?.data?.message || "Email ou mot de passe incorrect");
        }
    }

    return (
        <div className="login-container">
            <form className="login-form" onSubmit={handleLogin}>
                <h2>Connexion</h2>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Mot de passe"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                />
                <button type="submit">Se connecter</button>
                <button type="button" className="register-link" onClick={() => navigate("/register")}>Créer un compte</button>
            </form>
        </div>
    );
}

export default Login;
