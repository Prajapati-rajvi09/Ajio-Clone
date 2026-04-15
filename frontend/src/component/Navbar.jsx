import { NavLink } from 'react-router-dom';
import { User, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Navbar.css';

export const Navbar = () => {
    const { cartCount } = useCart();

    return (
        <header className="navbar">
            <div className="nav-top">
                <div className="logo">AJIO</div>
                <div className="search-bar">
                    <input type="text" placeholder="Search AJIO" />
                    <button>🔍</button>
                </div>
                <div className="nav-icons">
                    <NavLink to="/login" className="nav-link login-link">
                        <User size={20} />
                    </NavLink>
                    <NavLink to="/shopping" className="nav-link cart-link">
                        <ShoppingCart size={20} />
                        {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                    </NavLink>
                </div>
            </div>
            <div className="nav-bottom">
                <NavLink to="/Men" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>MEN</NavLink>
                <NavLink to="/Women" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>WOMEN</NavLink>
                <NavLink to="/Kids" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>KIDS</NavLink>
                <NavLink to="/Indie" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>Indie</NavLink>
            </div>
        </header>
    );
};
