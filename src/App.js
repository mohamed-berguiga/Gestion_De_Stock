import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Users from './pages/Users';
import Stock from './pages/Stock';
import Reports from './pages/Reports';
import AddUser from './pages/AddUser';
import AddProduct from './pages/AddProduct';
import EditProduct from './pages/EditProduct';
import EditUser from './pages/EditUser';
import Register from "./pages/Register";
function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/products" element={<Products />} />
                <Route path="/stock" element={<Stock />} />
                <Route path="/users" element={<Users />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/add-user" element={<AddUser />} />
                <Route path="/add-product" element={<AddProduct />} />
                <Route path="/edit-product" element={<EditProduct />} />
                <Route path="/edit-user" element={<EditUser />} />
                <Route path="/register" element={<Register />} />
            </Routes>
        </Router>
    );
}
export default App;