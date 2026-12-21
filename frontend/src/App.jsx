
import React, { useEffect, useMemo, useState } from "react";
import "./style.css";

const API = "http://localhost:5000/api/students";

const emptyForm = {
  name: "",
  phone: "",
  course: "",
  roomNumber: "",
  totalFees: "",
  paidFees: ""
};

function validateStudentForm(form) {
  const requiredFields = [
    ["name", "Student name"],
    ["phone", "Phone number"],
    ["course", "Course"],
    ["roomNumber", "Room number"]
  ];

  for (const [field, label] of requiredFields) {
    if (!String(form[field] || "").trim()) {
      return `${label} is required.`;
    }
  }

  if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
    return "Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.";
  }

  const totalFeesInput = String(form.totalFees ?? "").trim();
  const paidFeesInput = String(form.paidFees ?? "").trim();
  if (!totalFeesInput || !paidFeesInput) {
    return "Enter both total fees and paid fees.";
  }

  const totalFees = Number(totalFeesInput);
  const paidFees = Number(paidFeesInput);
  if (!Number.isFinite(totalFees) || !Number.isFinite(paidFees)) {
    return "Enter valid numbers for total fees and paid fees.";
  }
  if (totalFees < 0 || paidFees < 0) {
    return "Fees cannot be negative.";
  }
  if (paidFees > totalFees) {
    return "Paid fees cannot exceed total fees.";
  }

  return null;
}

const money = (value) =>
  "₹" + Number(value || 0).toLocaleString("en-IN");

function DonutChart({ paid, pending }) {
  const total = paid + pending;
  const percentage = total ? (paid / total) * 100 : 0;

  return (
    <div className="donut-wrap">
      <svg viewBox="0 0 180 180" className="donut">
        <circle cx="90" cy="90" r="68" fill="none"
          stroke="#edf0f7" strokeWidth="18" />
        <circle cx="90" cy="90" r="68" fill="none"
          stroke="#6258e8" strokeWidth="18"
          strokeDasharray={`${percentage * 4.273} 427.3`}
          strokeLinecap="round"
          transform="rotate(-90 90 90)" />
        <text x="90" y="85" textAnchor="middle"
          className="donut-value">{Math.round(percentage)}%</text>
        <text x="90" y="107" textAnchor="middle"
          className="donut-label">Collected</text>
      </svg>
    </div>
  );
}

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  async function loadStudents() {
    try {
      const response = await fetch(API);
      if (!response.ok) throw new Error("Unable to fetch students.");
      setStudents(await response.json());
    } catch (error) {
      setMessage("Cannot connect to backend. Check your server.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  const stats = useMemo(() => {
    const totalFees = students.reduce(
      (sum, s) => sum + Number(s.totalFees || 0), 0
    );
    const paid = students.reduce(
      (sum, s) => sum + Number(s.paidFees || 0), 0
    );

    return {
      totalFees,
      paid,
      pending: Math.max(0, totalFees - paid),
      count: students.length
    };
  }, [students]);

  const filteredStudents = students.filter((student) =>
    [student.name, student.phone, student.course, student.roomNumber]
      .some(value =>
        String(value || "").toLowerCase().includes(search.toLowerCase())
      )
  );

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function openAddForm() {
    setForm(emptyForm);
    setEditingId(null);
    setMessage("");
    setShowForm(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const validationMessage = validateStudentForm(form);
    if (validationMessage) {
      setMessage(validationMessage);
      return;
    }

    try {
      const response = await fetch(
        editingId ? `${API}/${editingId}` : API,
        {
          method: editingId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...form,
            name: form.name.trim(),
            phone: form.phone.trim(),
            course: form.course.trim(),
            roomNumber: form.roomNumber.trim(),
            totalFees: Number(form.totalFees.trim()),
            paidFees: Number(form.paidFees.trim())
          })
        }
      );

      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      setMessage(editingId ? "Student updated successfully." : "Student added successfully.");
      setShowForm(false);
      setForm(emptyForm);
      setEditingId(null);
      await loadStudents();
    } catch (error) {
      setMessage(error.message || "Something went wrong.");
    }
  }

  function editStudent(student) {
    setForm({
      name: student.name,
      phone: student.phone,
      course: student.course,
      roomNumber: student.roomNumber,
      totalFees: String(student.totalFees ?? 0),
      paidFees: String(student.paidFees ?? 0)
    });
    setEditingId(student._id);
    setShowForm(true);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function deleteStudent(id) {
    if (!window.confirm("Are you sure you want to delete this student?")) return;

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      setMessage("Student deleted successfully.");
      await loadStudents();
    } catch (error) {
      setMessage(error.message);
    }
  }

  const graphStudents = [...students]
    .sort((a, b) => Number(b.totalFees || 0) - Number(a.totalFees || 0))
    .slice(0, 6);

  const maxFees = Math.max(
    1,
    ...graphStudents.map(s => Number(s.totalFees || 0))
  );

  return (
    <div className="dashboard">

      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">H</div>
          <div>
            <h2>HostelHub</h2>
            <span>Management System</span>
          </div>
        </div>

        <p className="nav-heading">MAIN MENU</p>

        <a className="nav-link active" href="#overview">
          <span>▦</span> Dashboard
        </a>
        <a className="nav-link" href="#students">
          <span>♙</span> Students
        </a>
        <a className="nav-link" href="#finance">
          <span>₹</span> Fee Management
        </a>

        <div className="sidebar-bottom">
          <div className="admin-avatar">A</div>
          <div>
            <strong>Hostel Admin</strong>
            <span>Administrator</span>
          </div>
        </div>
      </aside>

      <main className="main-content">

        <header className="topbar">
          <div>
            <h1>Dashboard Overview</h1>
            <p>Welcome back! Here's your hostel summary.</p>
          </div>
          <button className="add-btn" onClick={openAddForm}>
            + Add Student
          </button>
        </header>

        {message && (
          <div className="notice">
            {message}
            <button onClick={() => setMessage("")}>×</button>
          </div>
        )}

        <section className="stats-grid" id="overview">

          <div className="stat-card">
            <div className="stat-top">
              <span>Total Students</span>
              <div className="stat-icon purple">♙</div>
            </div>
            <h2>{stats.count}</h2>
            <p>Registered hostel students</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Total Hostel Fees</span>
              <div className="stat-icon blue">₹</div>
            </div>
            <h2>{money(stats.totalFees)}</h2>
            <p>Expected fee collection</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Fees Collected</span>
              <div className="stat-icon green">✓</div>
            </div>
            <h2>{money(stats.paid)}</h2>
            <p>Amount received</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Pending Fees</span>
              <div className="stat-icon orange">!</div>
            </div>
            <h2>{money(stats.pending)}</h2>
            <p>Amount remaining</p>
          </div>

        </section>

        <section className="charts-grid" id="finance">

          <div className="content-card">
            <div className="card-heading">
              <div>
                <h3>Fee Collection Analysis</h3>
                <p>Paid and pending fee comparison</p>
              </div>
              <span className="tag">Overall</span>
            </div>

            <div className="donut-section">
              <DonutChart
                paid={stats.paid}
                pending={stats.pending}
              />

              <div className="legend">
                <div>
                  <span className="legend-dot paid-dot"></span>
                  <div>
                    <p>Fees Collected</p>
                    <strong>{money(stats.paid)}</strong>
                  </div>
                </div>
                <div>
                  <span className="legend-dot pending-dot"></span>
                  <div>
                    <p>Pending Fees</p>
                    <strong>{money(stats.pending)}</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="content-card">
            <div className="card-heading">
              <div>
                <h3>Student Fee Comparison</h3>
                <p>Top 6 students by total fees</p>
              </div>
            </div>

            <div className="bar-chart">
              {graphStudents.length === 0 ? (
                <p className="empty-chart">Add students to see the graph.</p>
              ) : graphStudents.map(student => {
                const paid = Number(student.paidFees || 0);
                const pending = Math.max(
                  0, Number(student.totalFees || 0) - paid
                );
                const total = Number(student.totalFees || 0);

                return (
                  <div className="bar-item" key={student._id}>
                    <div className="bar-label">
                      <span>{student.name}</span>
                      <strong>{money(total)}</strong>
                    </div>
                    <div className="bar-track">
                      <div className="bar-paid"
                        style={{ width: `${paid / maxFees * 100}%` }}>
                      </div>
                      <div className="bar-pending"
                        style={{ width: `${pending / maxFees * 100}%` }}>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="bar-legend">
              <span><i className="paid-dot"></i> Paid</span>
              <span><i className="pending-dot"></i> Pending</span>
            </div>
          </div>

        </section>

        <section className="content-card student-section" id="students">

          <div className="card-heading student-heading">
            <div>
              <h3>Student Management</h3>
              <p>Manage all hostel student records</p>
            </div>

            <input
              className="search-input"
              placeholder="Search students..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          {loading ? (
            <p className="empty-chart">Loading students...</p>
          ) : filteredStudents.length === 0 ? (
            <p className="empty-chart">No students found. Add your first student.</p>
          ) : (

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>STUDENT</th>
                    <th>PHONE</th>
                    <th>COURSE</th>
                    <th>ROOM</th>
                    <th>TOTAL FEES</th>
                    <th>PAID</th>
                    <th>PENDING</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredStudents.map(student => {
                    const pending = Math.max(
                      0,
                      Number(student.totalFees || 0) -
                      Number(student.paidFees || 0)
                    );

                    return (
                      <tr key={student._id}>
                        <td>
                          <div className="student-name">
                            <span className="student-avatar">
                              {student.name.charAt(0).toUpperCase()}
                            </span>
                            <strong>{student.name}</strong>
                          </div>
                        </td>
                        <td>{student.phone}</td>
                        <td>{student.course}</td>
                        <td><span className="room-tag">{student.roomNumber}</span></td>
                        <td>{money(student.totalFees)}</td>
                        <td className="paid-text">{money(student.paidFees)}</td>
                        <td>
                          <span className={pending > 0 ? "pending-tag" : "paid-tag"}>
                            {money(pending)}
                          </span>
                        </td>
                        <td>
                          <div className="table-actions">
                            <button className="edit-btn"
                              onClick={() => editStudent(student)}>Edit</button>
                            <button className="delete-btn"
                              onClick={() => deleteStudent(student._id)}>Delete</button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

        </section>

        <footer className="footer">
          HostelHub · Hostel Management System
        </footer>

      </main>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal">

            <div className="modal-heading">
              <div>
                <h2>{editingId ? "Edit Student" : "Add New Student"}</h2>
                <p>Enter student and hostel fee details.</p>
              </div>
              <button className="close-btn"
                onClick={() => setShowForm(false)}>×</button>
            </div>

            <form onSubmit={handleSubmit} className="modal-form" noValidate>

              <label>Student Name
                <input name="name" value={form.name}
                  onChange={handleChange} required placeholder="Student name" />
              </label>

              <label>Phone Number
                <input type="tel" name="phone" value={form.phone}
                  onChange={handleChange} required maxLength={10}
                  inputMode="numeric" placeholder="10-digit mobile number" />
              </label>

              <label>Course
                <input name="course" value={form.course}
                  onChange={handleChange} required placeholder="B.Tech CSE" />
              </label>

              <label>Room Number
                <input name="roomNumber" value={form.roomNumber}
                  onChange={handleChange} required placeholder="A-101" />
              </label>

              <label>Total Fees (₹)
                <input type="number" min="0" name="totalFees"
                  value={form.totalFees} onChange={handleChange}
                  required placeholder="50000" />
              </label>

              <label>Paid Fees (₹)
                <input type="number" min="0" name="paidFees"
                  value={form.paidFees} onChange={handleChange}
                  required placeholder="30000" />
              </label>

              <div className="modal-buttons">
                <button type="button" className="cancel-btn"
                  onClick={() => setShowForm(false)}>Cancel</button>
                <button type="submit" className="add-btn">
                  {editingId ? "Update Student" : "Save Student"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
