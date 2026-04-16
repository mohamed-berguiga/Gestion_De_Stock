import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import '../style/Users.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';





function Users() {
    const [users, setUsers] = useState([]);
    const navigate = useNavigate();
    const handleDelete = async (id) => {
        if (window.confirm("Voulez-vous vraiment supprimer cet utilisateur ?")) {
            try {
                await axios.delete(`http://localhost:8000/api/userData/delete-user/${id}`);
                alert("Utilisateur supprimé avec succès !");
                setUsers(users.filter(user => user.id !== id)); // supprime directement du state
            } catch (error) {
                console.error("Erreur lors de la suppression :", error);
                alert("Erreur lors de la suppression");
            }
        }
    };

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await axios.get('http://localhost:8000/api/userData/get-user-data');
                const mappedUsers = response.data.map(u => ({
                    id: u._id,
                    firstName: u.firstName,
                    lastName: u.lastName,
                    email: u.email,
                    numTel: u.numTel,
                    createdAt: new Date(u.createdAt).toLocaleDateString()
                }));
                setUsers(mappedUsers);
            } catch (error) {
                console.error('Erreur lors du chargement des utilisateurs :', error);
            }
        };

        fetchUsers();
    }, []);

    return (
        <div className="dashboard">
            <Sidebar />
            <div className="dashboard-content">
                <Navbar />
                <h1>Utilisateurs</h1>

                <button className="add-btn" onClick={() => navigate('/add-user')}>
                    Ajouter Utilisateur
                </button>

                <table className="users-table">
                    <thead>
                    <tr>
                        <th>Nom</th>
                        <th>Prénom</th>
                        <th>Email</th>
                        <th>Numéro</th>
                        <th>Actions</th>
                    </tr>
                    </thead>
                    <tbody>
                    {users.length === 0 ? (
                        <tr><td colSpan="6">Chargement des utilisateurs...</td></tr>
                    ) : (
                        users.map(user => (
                            <tr key={user.id}>
                                <td>{user.firstName}</td>
                                <td>{user.lastName}</td>
                                <td>{user.email}</td>
                                <td>{user.numTel}</td>

                                <td>
                                    <button className="edit-btn"
                                            onClick={() => navigate(`/edit-user`, {state: user})}>
                                        Modifier
                                    </button>

                                    <button
                                        className="delete-btn"
                                        onClick={() => handleDelete(user.id)}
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

export default Users;
