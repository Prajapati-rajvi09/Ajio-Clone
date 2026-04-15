import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Trash2, Edit3, UserPlus } from 'lucide-react';

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingUser, setEditingUser] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        role: 'user'
    });

    const API_URL = 'http://localhost:5000/api/auth';

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const res = await axios.get(API_URL);
            setUsers(res.data.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this user?')) return;
        try {
            await axios.delete(`${API_URL}/${id}`);
            fetchUsers();
        } catch (err) {
            alert('Error deleting user');
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            await axios.put(`${API_URL}/${editingUser}`, formData);
            setEditingUser(null);
            setFormData({ name: '', email: '', role: 'user' });
            fetchUsers();
            alert("User updated successfully!");
        } catch (err) {
            alert('Error updating user');
        }
    };

    const startEdit = (user) => {
        setEditingUser(user._id);
        setFormData({
            name: user.name,
            email: user.email,
            role: user.role || 'user'
        });
    };

    return (
        <div className="admin-users">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                <h3>Manage Users</h3>
            </div>

            {editingUser && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h3>Edit User</h3>
                        <form onSubmit={handleUpdate}>
                            <div className="form-group">
                                <label>Name</label>
                                <input className="form-input" required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                            </div>
                            <div className="form-group">
                                <label>Email</label>
                                <input className="form-input" required type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                            </div>
                            <div className="form-group">
                                <label>Role</label>
                                <select className="form-input" value={formData.role} onChange={e => setFormData({ ...formData, role: e.target.value })}>
                                    <option value="user">User</option>
                                    <option value="admin">Admin</option>
                                </select>
                            </div>
                            <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
                                <button type="submit" className="btn-add" style={{ flex: 1 }}>Update User</button>
                                <button type="button" onClick={() => setEditingUser(null)} className="btn-add" style={{ flex: 1, background: '#64748b' }}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="admin-table-container">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Registered At</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(u => (
                            <tr key={u._id}>
                                <td>{u.name}</td>
                                <td>{u.email}</td>
                                <td>
                                    <span style={{
                                        padding: '4px 8px',
                                        borderRadius: '4px',
                                        fontSize: '12px',
                                        background: u.role === 'admin' ? '#dcfce7' : '#f1f5f9',
                                        color: u.role === 'admin' ? '#166534' : '#475569'
                                    }}>
                                        {u.role || 'user'}
                                    </span>
                                </td>
                                <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                                <td>
                                    <button onClick={() => startEdit(u)} style={{ border: 'none', background: 'none', color: '#4f46e5', cursor: 'pointer', marginRight: 10 }}><Edit3 size={18} /></button>
                                    <button onClick={() => handleDelete(u._id)} style={{ border: 'none', background: 'none', color: '#ef4444', cursor: 'pointer' }}><Trash2 size={18} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminUsers;
