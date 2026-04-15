import React, { useState, useEffect } from "react";
import "./Attendance.css";

const Attendance = () => {
    const [activeTab, setActiveTab] = useState("mark"); // 'mark' | 'report'
    const [students, setStudents] = useState([]);
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
    const [attendanceData, setAttendanceData] = useState({});
    const [loading, setLoading] = useState(false);
    const [reportData, setReportData] = useState([]);
    const [showSuccess, setShowSuccess] = useState(false);

    const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

    // Hide popup after 3 seconds
    useEffect(() => {
        if (showSuccess) {
            const timer = setTimeout(() => setShowSuccess(false), 3000);
            return () => clearTimeout(timer);
        }
    }, [showSuccess]);

    // Fetch all students on mount
    useEffect(() => {
        fetchStudents();
    }, []);

    // Fetch report data when switching to report tab or date changes
    useEffect(() => {
        if (activeTab === "report") {
            fetchReport();
        }
    }, [activeTab, selectedDate, selectedMonth, selectedYear]);

    const fetchStudents = async () => {
        try {
            const res = await fetch("http://localhost:5000/api/students?limit=1000");
            const data = await res.json();
            if (data.ok) {
                setStudents(data.data);
            }
        } catch (error) {
            console.error("Error fetching students:", error);
        }
    };

    const fetchReport = async () => {
        try {
            setLoading(true);
            // Decide query based on view
            // For now, let's just default to monthly view in report tab for "Total Report"
            const query = `month=${selectedMonth}&year=${selectedYear}`;
            const res = await fetch(`http://localhost:5000/api/attendance?${query}`);
            const data = await res.json();
            if (data.ok) {
                setReportData(data.data);
            }
        } catch (error) {
            console.error("Error fetching report:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = (studentId, status) => {
        setAttendanceData((prev) => ({
            ...prev,
            [studentId]: status,
        }));
    };

    const handleSubmit = async () => {
        try {
            if (Object.keys(attendanceData).length === 0) {
                alert("Please mark attendance for at least one student.");
                return;
            }

            const payload = {
                attendanceData: Object.entries(attendanceData).map(([studentId, status]) => ({
                    studentId,
                    date: selectedDate,
                    status,
                })),
            };

            const res = await fetch("http://localhost:5000/api/attendance/bulk", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            const result = await res.json();
            if (result.ok) {
                setShowSuccess(true);
                setAttendanceData({});
            } else {
                alert("Error saving attendance: " + result.message);
            }
        } catch (error) {
            console.error("Error submitting attendance:", error);
            alert("Failed to submit attendance.");
        }
    };

    // Helper to process monthly data
    const getDaysInMonth = (month, year) => new Date(year, month, 0).getDate();

    // Group records by student
    const processMonthlyData = () => {
        const daysInMonth = getDaysInMonth(selectedMonth, selectedYear);
        const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);

        const studentMap = {};

        // Initialize students
        students.forEach(student => {
            studentMap[student._id] = {
                details: student,
                attendance: {},
                stats: { Present: 0, Absent: 0, Late: 0, Leave: 0 }
            };
        });

        // Fill attendance
        reportData.forEach(record => {
            if (studentMap[record.studentId?._id]) { // Check if student still exists
                const day = new Date(record.date).getDate();
                studentMap[record.studentId._id].attendance[day] = record.status;

                // Update stats
                if (record.status === "Present") studentMap[record.studentId._id].stats.Present++;
                else if (record.status === "Absent") studentMap[record.studentId._id].stats.Absent++;
                else if (record.status === "Late") studentMap[record.studentId._id].stats.Late++;
                else if (record.status === "On Leave") studentMap[record.studentId._id].stats.Leave++;
            }
        });

        return { daysArray, studentMap };
    };

    const { daysArray, studentMap } = activeTab === "report" ? processMonthlyData() : { daysArray: [], studentMap: {} };

    return (
        <div className="attendance-container">
            {showSuccess && (
                <div className="success-popup">
                    <span>✅ Attendance Saved Successfully!</span>
                </div>
            )}
            <h1 className="attendance-header">Attendance Management</h1>

            <div className="attendance-tabs">
                <button
                    className={`tab-button ${activeTab === "mark" ? "active" : ""}`}
                    onClick={() => setActiveTab("mark")}
                >
                    Mark Attendance
                </button>
                <button
                    className={`tab-button ${activeTab === "report" ? "active" : ""}`}
                    onClick={() => setActiveTab("report")}
                >
                    Monthly Report
                </button>
            </div>

            {activeTab === "mark" ? (
                <>
                    <div className="actions-bar">
                        <div className="date-picker-group">
                            <label htmlFor="date-select">Select Date:</label>
                            <input
                                type="date"
                                id="date-select"
                                className="date-input"
                                value={selectedDate}
                                onChange={(e) => setSelectedDate(e.target.value)}
                            />
                        </div>
                        <button className="save-btn" onClick={handleSubmit}>
                            Save Attendance
                        </button>
                    </div>

                    <div className="attendance-content">
                        <div className="students-grid">
                            {students.map((student) => (
                                <div key={student._id} className="student-card">
                                    <div className="student-info">
                                        <h3>{student.fullName}</h3>
                                        <p>{student.course}</p>
                                    </div>
                                    <div className="attendance-options">
                                        {["Present", "Absent", "Late", "On Leave"].map((status) => (
                                            <label key={status} className="radio-label">
                                                <input
                                                    type="radio"
                                                    name={`status-${student._id}`}
                                                    value={status}
                                                    checked={attendanceData[student._id] === status}
                                                    onChange={() => handleStatusChange(student._id, status)}
                                                />
                                                {status}
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </>
            ) : (
                <div className="attendance-report">
                    <div className="report-controls">
                        <select
                            value={selectedMonth}
                            onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
                        >
                            {Array.from({ length: 12 }, (_, i) => (
                                <option key={i + 1} value={i + 1}>
                                    {new Date(0, i).toLocaleString('default', { month: 'long' })}
                                </option>
                            ))}
                        </select>
                        <select
                            value={selectedYear}
                            onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                        >
                            <option value={2024}>2024</option>
                            <option value={2025}>2025</option>
                            <option value={2026}>2026</option>
                        </select>
                    </div>

                    {loading ? (
                        <p>Loading report...</p>
                    ) : (
                        <div className="table-responsive">
                            <table className="report-grid-monthly">
                                <thead>
                                    <tr>
                                        <th>Student</th>
                                        {daysArray.map(day => <th key={day}>{day}</th>)}
                                        <th>Pres</th>
                                        <th>Abs</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {Object.values(studentMap).map(({ details, attendance, stats }) => (
                                        <tr key={details._id}>
                                            <td>
                                                <strong>{details.fullName}</strong>
                                                <div style={{ fontSize: "0.8em", color: "#666" }}>{details.course}</div>
                                            </td>
                                            {daysArray.map(day => {
                                                const status = attendance[day];
                                                let symbol = "-";
                                                let className = "cell-empty";
                                                if (status === "Present") { symbol = "P"; className = "cell-present"; }
                                                else if (status === "Absent") { symbol = "A"; className = "cell-absent"; }
                                                else if (status === "Late") { symbol = "L"; className = "cell-late"; }
                                                else if (status === "On Leave") { symbol = "OL"; className = "cell-leave"; }
                                                else if (status === "Half-day") { symbol = "HD"; className = "cell-late"; }

                                                return <td key={day} className={className}>{symbol}</td>;
                                            })}
                                            <td style={{ fontWeight: "bold", color: "green" }}>{stats.Present}</td>
                                            <td style={{ fontWeight: "bold", color: "red" }}>{stats.Absent}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            )}

        </div>
    );
};

export default Attendance;
