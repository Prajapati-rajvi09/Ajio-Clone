import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Result.css"; 

export const Result = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    studentId: "",
    rollNo: "",
    maths: "",
    science: "",
    english: "",
    examSession: "2024-25",
    remarks: "",
  });

  const API_URL = "http://localhost:5000/api/result";

  // 1. Data Fetch Karne ke liye (Read)
  const fetchResults = async () => {
    setLoading(true);
    try {
      const response = await axios.get(API_URL);
      setResults(response.data.data);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResults();
  }, []);

  // 2. Input change handle karne ke liye
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 3. Naya Result add karne ke liye (Create)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(API_URL, formData);
      if (res.data.ok) {
        alert("Result successfully save ho gaya!");
        setFormData({
          studentId: "",
          rollNo: "",
          maths: "",
          science: "",
          english: "",
          examSession: "2024-25",
          remarks: "",
        });
        fetchResults();
      }
    } catch (error) {
      alert(error.response?.data?.message || "Error occurred");
    }
  };

  // 4. Result delete karne ke liye (Delete)
  const handleDelete = async (id) => {
    if (window.confirm("Kya aap delete karna chahte hain?")) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchResults();
      } catch (error) {
        alert("Delete fail ho gaya");
      }
    }
  };

  return (
    <div className="result-container">
      <h2>🎓 Student Result System</h2>

      {/* FORM SECTION */}
      <div className="form-section">
        <h3>Add Student Marks</h3>
        <form onSubmit={handleSubmit} className="form-grid">
          <input type="text" name="studentId" placeholder="Student MongoDB ID" value={formData.studentId} onChange={handleChange} required />
          <input type="text" name="rollNo" placeholder="Roll Number" value={formData.rollNo} onChange={handleChange} required />
          <input type="number" name="maths" placeholder="Maths Marks" value={formData.maths} onChange={handleChange} required />
          <input type="number" name="science" placeholder="Science Marks" value={formData.science} onChange={handleChange} required />
          <input type="number" name="english" placeholder="English Marks" value={formData.english} onChange={handleChange} required />
          <input type="text" name="examSession" placeholder="Session (2024-25)" value={formData.examSession} onChange={handleChange} />
          <textarea name="remarks" placeholder="Any remarks..." value={formData.remarks} onChange={handleChange} />
          <button type="submit" className="submit-btn">Save Result</button>
        </form>
      </div>

      {/* TABLE SECTION */}
      <div className="table-container">
        {loading ? (
          <p className="loading">Loading data, please wait...</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Student Name</th>
                <th>M/S/E</th>
                <th>Total (%)</th>
                <th>Grade</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {results.map((res) => (
                <tr key={res._id}>
                  <td>{res.rollNo}</td>
                  <td><strong>{res.studentId?.fullName || "N/A"}</strong></td>
                  <td>{`${res.subjects.maths} | ${res.subjects.science} | ${res.subjects.english}`}</td>
                  <td>{res.totalMarks} ({res.percentage}%)</td>
                  <td><span className="grade-badge">{res.grade}</span></td>
                  <td>
                    <span className={res.status === "Pass" ? "status-pass" : "status-fail"}>
                      {res.status}
                    </span>
                  </td>
                  <td>
                    <button onClick={() => handleDelete(res._id)} className="delete-btn">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Result;