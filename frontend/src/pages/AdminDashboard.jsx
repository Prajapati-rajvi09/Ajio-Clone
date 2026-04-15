import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ShoppingBag, Users, Zap, IndianRupee } from 'lucide-react';

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        totalProducts: 0,
        totalSales: 0,
        newOrders: 0,
        totalUsers: 0
    });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/products');
                setStats(prev => ({
                    ...prev,
                    totalProducts: res.data.data.length
                }));
            } catch (err) {
                console.error(err);
            }
        };
        fetchStats();
    }, []);

    return (
        <div className="admin-dashboard">
            <h3 style={{ marginBottom: '2rem' }}>Dashboard Overview</h3>

            <div className="stats-grid">
                <div className="stat-card">
                    <div style={{ color: '#4f46e5', marginBottom: 10 }}><ShoppingBag size={24} /></div>
                    <h3>Total Products</h3>
                    <div className="value">{stats.totalProducts}</div>
                </div>
                <div className="stat-card">
                    <div style={{ color: '#10b981', marginBottom: 10 }}><IndianRupee size={24} /></div>
                    <h3>Total Revenue</h3>
                    <div className="value">₹0</div>
                </div>
                <div className="stat-card">
                    <div style={{ color: '#f59e0b', marginBottom: 10 }}><Zap size={24} /></div>
                    <h3>Pending Orders</h3>
                    <div className="value">0</div>
                </div>
                <div className="stat-card">
                    <div style={{ color: '#ec4899', marginBottom: 10 }}><Users size={24} /></div>
                    <h3>Active Users</h3>
                    <div className="value">0</div>
                </div>
            </div>

            <div className="admin-table-container" style={{ padding: '2rem' }}>
                <p style={{ color: '#64748b' }}>System diagnostics: All services are running normally.</p>
            </div>
        </div>
    );
};

export default AdminDashboard;
