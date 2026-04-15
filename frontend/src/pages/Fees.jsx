import React, { useState, useEffect } from 'react';
import axios from "axios";
import './Fees.css';

const API_URL = "http://localhost:5000/api/fees";

export const Fees = () => {
  const [fees, setFees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const getCurrentDateTime = () => {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    return now.toISOString().slice(0, 16);
  };

  const [formData, setFormData] = useState({
    StudentId: "",
    amountPaid: "",
    feeType: "Tuition",
    paymentMode: "Cash",
    paymentDate: getCurrentDateTime(),
    status: "Paid",
    remarks: "",
  });

  const fetchFees = async () => {
    setLoading(true);
    try {
      const response = await axios.get(API_URL);
      setFees(response.data.data);
    } catch (error) { console.error(error); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchFees(); }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      StudentId: "", amountPaid: "", feeType: "Tuition",
      paymentMode: "Cash", paymentDate: getCurrentDateTime(), status: "Paid", remarks: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, formData);
      } else {
        await axios.post(API_URL, formData);
      }
      resetForm();
      fetchFees();
      alert("Success!");
    } catch (error) { alert("Error saving data"); }
  };

  const handleEdit = (fee) => {
    setEditingId(fee._id);
    setFormData({
      StudentId: fee.StudentId?._id || fee.StudentId,
      amountPaid: fee.amountPaid,
      feeType: fee.feeType,
      paymentMode: fee.paymentMode,
      paymentDate: new Date(fee.paymentDate).toISOString().slice(0, 16),
      status: fee.status,
      remarks: fee.remarks || "",
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this record?")) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchFees();
        alert("Record deleted!");
      } catch (error) {
        alert("Error deleting record");
      }
    }
  };

  return (
    <div className="fee-container">
      <div className="fee-header">
        <h1>Fees <span className="text-highlight">Manager</span></h1>
      </div>

      <div className="fee-card form-section">
        <form onSubmit={handleSubmit} className="fee-form">
          <div className="input-group">
            <label>Student ID</label>
            <input name="StudentId" value={formData.StudentId} onChange={handleChange} required />
          </div>
          <div className="input-group">
            <label>Amount (₹)</label>
            <input type="number" name="amountPaid" value={formData.amountPaid} onChange={handleChange} required />
          </div>
          <div className="input-group">
            <label>Payment Mode</label>
            <select name="paymentMode" value={formData.paymentMode} onChange={handleChange}>
              <option value="Cash">Cash</option>
              <option value="Online">Online</option>
              <option value="Bank Transfer">Bank Transfer</option>
            </select>
          </div>
          <div className="input-group">
            <label>Current Date & Time</label>
            <input type="datetime-local" name="paymentDate" value={formData.paymentDate} onChange={handleChange} required />
          </div>
          <div className="form-actions full-width">
            <button type="submit" className="btn-primary">
              {editingId ? "Update Record" : "Confirm Payment"}
            </button>
            {editingId && <button type="button" onClick={resetForm} className="btn-secondary">Cancel</button>}
          </div>
        </form>
      </div>

      <div className="fee-card table-section">
        {loading ? <div className="loader">Loading...</div> : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Amount</th>
                  <th>Date & Time</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'center' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {fees.length > 0 ? fees.map((fee) => (
                  <tr key={fee._id}>
                    <td>{fee.StudentId?.fullName || "N/A"}</td>
                    <td>₹{fee.amountPaid}</td>
                    <td>{new Date(fee.paymentDate).toLocaleString()}</td>
                    <td><span className={`status-pill ${fee.status.toLowerCase()}`}>{fee.status}</span></td>
                    <td>
                      <div className="actions">
                        <button className="edit-link" onClick={() => handleEdit(fee)}>Edit</button>
                        <button className="delete-link" onClick={() => handleDelete(fee._id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                )) : <tr><td colSpan="5" className="no-data">No records found</td></tr>}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};