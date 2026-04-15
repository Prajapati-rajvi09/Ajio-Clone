import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, LogOut, PackagePlus, Users } from 'lucide-react';
import './AdminPanel.css';

const AdminLayout = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        // Simple logout for demo
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <div className="admin-layout">
            <aside className="admin-sidebar">
                <div className="admin-logo">
                    <ShoppingBag size={28} />
                    <span>ADMIN HUB</span>
                </div>
                <nav className="nav-links">
                    <NavLink to="/admin/dashboard" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
                        <LayoutDashboard size={20} />
                        Dashboard
                    </NavLink>
                    <NavLink to="/admin/products" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
                        <PackagePlus size={20} />
                        Products
                    </NavLink>
                    <NavLink to="/admin/users" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
                        <Users size={20} />
                        Users
                    </NavLink>
                </nav>
                <div style={{ marginTop: 'auto' }}>
                    <button onClick={handleLogout} className="nav-item" style={{ background: 'none', border: 'none', cursor: 'pointer', width: '100%', textAlign: 'left' }}>
                        <LogOut size={20} />
                        Logout
                    </button>
                </div>
            </aside>
            <main className="admin-main">
                <header className="admin-header">
                    <h2>Admin Management</h2>
                    <div className="admin-user-info">
                        <strong>{JSON.parse(localStorage.getItem('user'))?.name || 'Admin'}</strong>
                    </div>
                </header>
                <div className="admin-content">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default AdminLayout;
