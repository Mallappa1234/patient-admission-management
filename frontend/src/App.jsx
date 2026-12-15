
import { useEffect, useState } from "react";
import api from "./api";
import { Plus, Search, Pencil, Trash2, LogOut, Users } from "lucide-react";
import "./App.css";

function App() {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [ward, setWard] = useState("");
  const [department, setDepartment] = useState("");
  const [doctor, setDoctor] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    name: "",
    age: "",
    gender: "",
    ward: "",
    department: "",
    doctor: "",
    admission_date: "",
    status: "Admitted",
  };

  const [form, setForm] = useState(emptyForm);

  const loadPatients = async () => {
    try {
      const response = await api.get("patients/", {
        params: { search, ward, department, doctor },
      });
      setPatients(response.data);
    } catch (error) {
      console.error("Failed to load patients:", error);
      alert("Could not load patients. Check that the backend is running.");
    }
  };

  useEffect(() => {
    loadPatients();
  }, [search, ward, department, doctor]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`patients/${editingId}/`, form);
      } else {
        await api.post("patients/", form);
      }
      setForm(emptyForm);
      setEditingId(null);
      setShowForm(false);
      loadPatients();
    } catch (error) {
      const errors = error.response?.data;
      alert(
        errors
          ? JSON.stringify(errors, null, 2)
          : "Unable to save patient. Check the backend."
      );
    }
  };

  const handleEdit = (patient) => {
    setForm({
      name: patient.name,
      age: patient.age,
      gender: patient.gender,
      ward: patient.ward,
      department: patient.department,
      doctor: patient.doctor,
      admission_date: patient.admission_date,
      status: patient.status,
    });
    setEditingId(patient.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this patient?")) return;
    try {
      await api.delete(`patients/${id}/`);
      loadPatients();
    } catch {
      alert("Unable to delete patient.");
    }
  };

  const handleDischarge = async (id) => {
    try {
      await api.patch(`patients/${id}/discharge/`);
      loadPatients();
    } catch {
      alert("Unable to discharge patient.");
    }
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>Care<span>Flow</span></h2>
        <p className="nav-active"> <Users size={18} /> Patients</p>
        <p className="sidebar-note">Patient Admission System</p>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <h1>Patient Management</h1>
            <p>Manage hospital admissions and patient records</p>
          </div>
          <button className="add-btn" onClick={() => {
            setForm(emptyForm);
            setEditingId(null);
            setShowForm(true);
          }}>
            <Plus size={18} /> Add Patient
          </button>
        </header>

        <section className="stats">
          <div className="stat-card">
            <span>Total Patients</span>
            <h2>{patients.length}</h2>
          </div>
          <div className="stat-card">
            <span>Admitted</span>
            <h2>{patients.filter(p => p.status === "Admitted").length}</h2>
          </div>
          <div className="stat-card">
            <span>Discharged</span>
            <h2>{patients.filter(p => p.status === "Discharged").length}</h2>
          </div>
        </section>

        <section className="content-card">
          <div className="filters">
            <div className="search-box">
              <Search size={18} />
              <input
                placeholder="Search patient name..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>

            <select value={ward} onChange={e => setWard(e.target.value)}>
              <option value="">All Wards</option>
              {["General Ward", "ICU", "Private Ward", "Emergency Ward"].map(v => <option key={v}>{v}</option>)}
            </select>

            <select value={department} onChange={e => setDepartment(e.target.value)}>
              <option value="">All Departments</option>
              {["Cardiology", "Neurology", "Orthopedics", "Pediatrics", "General Medicine"].map(v => <option key={v}>{v}</option>)}
            </select>

            <select value={doctor} onChange={e => setDoctor(e.target.value)}>
              <option value="">All Doctors</option>
              {["Dr. Kumar", "Dr. Priya", "Dr. Raj", "Dr. Anjali"].map(v => <option key={v}>{v}</option>)}
            </select>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Age / Gender</th>
                  <th>Ward</th>
                  <th>Department</th>
                  <th>Doctor</th>
                  <th>Admission Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {patients.map(patient => (
                  <tr key={patient.id}>
                    <td><strong>{patient.name}</strong></td>
                    <td>{patient.age} / {patient.gender}</td>
                    <td>{patient.ward}</td>
                    <td>{patient.department}</td>
                    <td>{patient.doctor}</td>
                    <td>{patient.admission_date}</td>
                    <td>
                      <span className={`status ${patient.status.toLowerCase()}`}>
                        {patient.status}
                      </span>
                    </td>
                    <td className="actions">
                      <button title="Edit" onClick={() => handleEdit(patient)}><Pencil size={16}/></button>
                      {patient.status === "Admitted" && (
                        <button title="Discharge" onClick={() => handleDischarge(patient.id)}>Discharge</button>
                      )}
                      <button title="Delete" onClick={() => handleDelete(patient.id)}><Trash2 size={16}/></button>
                    </td>
                  </tr>
                ))}
                {patients.length === 0 && (
                  <tr><td colSpan="8" className="empty">No patients found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {showForm && (
          <div className="modal">
            <form className="patient-form" onSubmit={handleSubmit}>
              <h2>{editingId ? "Edit Patient" : "Add New Patient"}</h2>

              <label>Patient Name</label>
              <input name="name" value={form.name} onChange={handleChange} required pattern="[A-Za-z ]+" title="Letters and spaces only" />

              <label>Age</label>
              <input name="age" type="number" min="0" max="120" value={form.age} onChange={handleChange} required />

              <label>Gender</label>
              <select name="gender" value={form.gender} onChange={handleChange} required>
                <option value="">Select Gender</option>
                {["Male", "Female", "Other"].map(v => <option key={v}>{v}</option>)}
              </select>

              <label>Ward</label>
              <select name="ward" value={form.ward} onChange={handleChange} required>
                <option value="">Select Ward</option>
                {["General Ward", "ICU", "Private Ward", "Emergency Ward"].map(v => <option key={v}>{v}</option>)}
              </select>

              <label>Department</label>
              <select name="department" value={form.department} onChange={handleChange} required>
                <option value="">Select Department</option>
                {["Cardiology", "Neurology", "Orthopedics", "Pediatrics", "General Medicine"].map(v => <option key={v}>{v}</option>)}
              </select>

              <label>Doctor</label>
              <select name="doctor" value={form.doctor} onChange={handleChange} required>
                <option value="">Select Doctor</option>
                {["Dr. Kumar", "Dr. Priya", "Dr. Raj", "Dr. Anjali"].map(v => <option key={v}>{v}</option>)}
              </select>

              <label>Admission Date</label>
              <input name="admission_date" type="date" max={new Date().toLocaleDateString("en-CA")} value={form.admission_date} onChange={handleChange} required />

              <label>Status</label>
              <select name="status" value={form.status} onChange={handleChange} required>
                <option>Admitted</option>
                <option>Discharged</option>
              </select>

              <div className="form-actions">
                <button type="button" className="cancel-btn" onClick={resetForm}>Cancel</button>
                <button type="submit" className="add-btn">Save Patient</button>
              </div>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
