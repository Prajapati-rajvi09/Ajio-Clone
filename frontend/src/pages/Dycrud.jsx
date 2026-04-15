import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = "http://localhost:5000/api/students";

export const Dycrud = () => {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({ fullName: '', email: '', phone: '', address: '', course: '' });
  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);

  // Success message ke liye state
  const [successMessage, setSuccessMessage] = useState("");

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const response = await axios.get(API_URL);
      if (response.data) {
        setStudents(response.data.data || response.data || []);
      }
    } catch (error) {
      console.error("Fetch Error:", error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const validate = () => {
    let tempErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;

    if (!formData.fullName?.trim()) tempErrors.fullName = "Name is required";
    if (!formData.email?.trim()) {
      tempErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = "Invalid Email";
    }
    if (!formData.phone?.trim()) {
      tempErrors.phone = "Phone is required";
    } else if (!phoneRegex.test(formData.phone)) {
      tempErrors.phone = "Must be 10 digits";
    }
    if (!formData.address?.trim()) tempErrors.address = "Address is required";
    if (!formData.course?.trim()) tempErrors.course = "Course is required";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, formData);
        showSuccess("Student updated successfully!");
      } else {
        await axios.post(API_URL, formData);
        showSuccess("Student added successfully!");
      }
      resetForm();
      fetchStudents();
    } catch (error) {
      // --- EMAIL ALREADY EXISTS LOGIC ---
      const serverMsg = error.response?.data?.message || "";

      // Agar backend "Email already exists" bhej raha hai
      if (serverMsg.toLowerCase().includes("email") && (serverMsg.toLowerCase().includes("exist") || serverMsg.toLowerCase().includes("duplicate"))) {
        setErrors({
          ...errors,
          email: "This email is already registered!" // Red message under input
        });
      } else {
        alert("Error: " + (serverMsg || "Operation failed"));
      }
    }
  };

  // Success message dikhane aur hide karne ka logic
  const showSuccess = (msg) => {
    setSuccessMessage(msg);
    setTimeout(() => {
      setSuccessMessage("");
    }, 3000); // 3 seconds baad hide ho jayega
  };

  const resetForm = () => {
    setFormData({ fullName: '', email: '', phone: '', address: '', course: '' });
    setErrors({});
    setEditingId(null);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete karna chahte ho?")) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      if (editingId === id) resetForm();
      fetchStudents();
      showSuccess("Student deleted successfully!");
    } catch (error) {
      alert("Delete failed!");
    }
  };

  const handleEdit = (student) => {
    setEditingId(student._id);
    setFormData({ ...student });
    setErrors({});
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>

      {/* --- GREEN SUCCESS MESSAGE --- */}
      {successMessage && (
        <div style={{
          backgroundColor: '#d4edda',
          color: '#155724',
          padding: '12px',
          borderRadius: '5px',
          marginBottom: '15px',
          border: '1px solid #c3e6cb',
          fontWeight: 'bold',
          textAlign: 'center'
        }}>
          {successMessage}
        </div>
      )}

      <h2>🎓 Student Dashboard</h2>

      <form onSubmit={handleSubmit} style={{ background: '#f9f9f9', padding: '20px', marginBottom: '30px', borderRadius: '8px', border: '1px solid #ddd' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', alignItems: 'flex-start' }}>

          {['fullName', 'email', 'phone', 'address', 'course'].map((field) => (
            <div key={field} style={{ display: 'flex', flexDirection: 'column', minWidth: '180px' }}>
              <input
                name={field}
                placeholder={field === 'fullName' ? 'Full Name' : field.charAt(0).toUpperCase() + field.slice(1)}
                value={formData[field]}
                onChange={handleChange}
                style={{
                  border: errors[field] ? '2px solid red' : '1px solid #ccc',
                  padding: '8px',
                  borderRadius: '4px'
                }}
              />
              {errors[field] && <span style={{ color: 'red', fontSize: '11px', marginTop: '4px', fontWeight: 'bold' }}>{errors[field]}</span>}
            </div>
          ))}

          <div style={{ display: 'flex', gap: '10px' }}>
            <button type="submit" style={{ backgroundColor: editingId ? '#ff9800' : '#28a745', color: 'white', border: 'none', padding: '8px 20px', cursor: 'pointer', borderRadius: '4px', fontWeight: 'bold' }}>
              {editingId ? "Update" : "Add Student"}
            </button>
            {editingId && <button type="button" onClick={resetForm} style={{ padding: '8px 15px', borderRadius: '4px', cursor: 'pointer' }}>Cancel</button>}
          </div>
        </div>
      </form>

      {loading ? <p>Loading...</p> : (
        <table border="1" width="100%" style={{ borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: '#343a40', color: 'white' }}>
              <th style={{ padding: '10px' }}>Name</th>
              <th style={{ padding: '10px' }}>Email</th>
              <th style={{ padding: '10px' }}>Phone</th>
              <th style={{ padding: '10px' }}>Address</th>
              <th style={{ padding: '10px' }}>Course</th>
              <th style={{ padding: '10px' }}>Result (Grade)</th>
              <th style={{ padding: '10px' }}>Fees (Status)</th>
              <th style={{ padding: '10px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.length > 0 ? students.map((s) => (
              <tr key={s._id}>
                <td style={{ padding: '10px' }}>{s.fullName}</td>
                <td style={{ padding: '10px' }}>{s.email}</td>
                <td style={{ padding: '10px' }}>{s.phone}</td>
                <td style={{ padding: '10px' }}>{s.address}</td>
                <td style={{ padding: '10px' }}>{s.course}</td>
                <td style={{ padding: '10px' }}>
                  {s.resultDetails && s.resultDetails.length > 0 ? (() => {
                    const latest = s.resultDetails.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))[0];
                    return (
                      <span style={{ color: latest.status === 'Pass' ? 'green' : 'red', fontWeight: 'bold' }}>
                        {latest.grade} ({latest.status})
                      </span>
                    );
                  })() : <span style={{ color: '#ccc' }}>N/A</span>}
                </td>
                <td style={{ padding: '10px' }}>
                  {s.feeDetails && s.feeDetails.length > 0 ? (() => {
                    const latest = s.feeDetails.sort((a, b) => new Date(b.paymentDate) - new Date(a.paymentDate))[0];
                    return (
                      <span style={{ color: latest.status === 'Paid' ? 'green' : latest.status === 'Failed' ? 'red' : 'orange', fontWeight: 'bold' }}>
                        {latest.status}
                      </span>
                    );
                  })() : <span style={{ color: '#ccc' }}>N/A</span>}
                </td>
                <td style={{ padding: '10px' }}>
                  <button onClick={() => handleEdit(s)}>Edit</button>
                  <button onClick={() => handleDelete(s._id)} style={{ color: 'red', marginLeft: '5px' }}>Delete</button>
                </td>
              </tr>
            )) : (
              <tr><td colSpan="6" style={{ textAlign: 'center', padding: '20px' }}>No data available.</td></tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};