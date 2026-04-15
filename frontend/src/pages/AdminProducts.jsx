import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Trash2, Edit3, Plus } from 'lucide-react';

const AdminProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        mrp: '',
        category: 'Men',
        image: '',
        stock: 0
    });

    const API_URL = 'http://localhost:5000/api/products';

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await axios.get(API_URL);
            setProducts(res.data.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this product?')) return;
        try {
            await axios.delete(`${API_URL}/${id}`);
            fetchProducts();
        } catch (err) {
            alert('Error deleting product');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingProduct) {
                await axios.put(`${API_URL}/${editingProduct._id}`, formData);
            } else {
                await axios.post(API_URL, formData);
            }
            setShowModal(false);
            setEditingProduct(null);
            setFormData({ name: '', description: '', price: '', mrp: '', category: 'Men', image: '', stock: 0 });
            fetchProducts();
        } catch (err) {
            alert('Error saving product');
        }
    };

    const handleEdit = (prod) => {
        setEditingProduct(prod);
        setFormData(prod);
        setShowModal(true);
    };

    return (
        <div className="admin-products">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                <h3>Manage Products</h3>
                <button className="btn-add" onClick={() => { setEditingProduct(null); setShowModal(true); }}>
                    <Plus size={18} /> Add Product
                </button>
            </div>

            <div className="admin-table-container">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Image</th>
                            <th>Name</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(p => (
                            <tr key={p._id}>
                                <td><img src={p.image} alt={p.name} style={{ width: 40, height: 40, borderRadius: 4, objectFit: 'cover' }} /></td>
                                <td>{p.name}</td>
                                <td>{p.category}</td>
                                <td>₹{p.price}</td>
                                <td>{p.stock}</td>
                                <td>
                                    <button onClick={() => handleEdit(p)} style={{ border: 'none', background: 'none', color: '#4f46e5', cursor: 'pointer', marginRight: 10 }}><Edit3 size={18} /></button>
                                    <button onClick={() => handleDelete(p._id)} style={{ border: 'none', background: 'none', color: '#ef4444', cursor: 'pointer' }}><Trash2 size={18} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {showModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h3>{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Product Name</label>
                                <input className="form-input" required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                            </div>
                            <div className="form-group">
                                <label>Description</label>
                                <textarea className="form-input" required value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                                <div className="form-group">
                                    <label>Price (After Discount)</label>
                                    <input type="number" className="form-input" required value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} />
                                </div>
                                <div className="form-group">
                                    <label>MRP (Original Price)</label>
                                    <input type="number" className="form-input" required value={formData.mrp} onChange={e => setFormData({ ...formData, mrp: e.target.value })} />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Category</label>
                                <select className="form-input" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}>
                                    <option value="Men">Men</option>
                                    <option value="Women">Women</option>
                                    <option value="Kids">Kids</option>
                                    <option value="Indie">Indie</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Image URL</label>
                                <input className="form-input" value={formData.image} onChange={e => setFormData({ ...formData, image: e.target.value })} placeholder="https://..." />
                            </div>
                            <div className="form-group">
                                <label>Stock</label>
                                <input type="number" className="form-input" value={formData.stock} onChange={e => setFormData({ ...formData, stock: e.target.value })} />
                            </div>
                            <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
                                <button type="submit" className="btn-add" style={{ flex: 1 }}>Save Product</button>
                                <button type="button" onClick={() => setShowModal(false)} className="btn-add" style={{ flex: 1, background: '#64748b' }}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminProducts;
