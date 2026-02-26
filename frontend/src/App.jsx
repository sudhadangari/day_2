import { useEffect, useState } from "react";
import { getPatients, addPatient, deletePatient } from "./api/patientApi";
import "./App.css";

function App() {
  const [patients, setPatients] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [disease, setDisease] = useState("");
  const [loading, setLoading] = useState(false);

  const loadPatients = async () => {
    try {
      const res = await getPatients();
      setPatients(res.data);
    } catch (error) {
      console.error("Failed to load patients", error);
    }
  };

  useEffect(() => {
    loadPatients();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!name || !age || !disease) return;
    setLoading(true);
    try {
      await addPatient({ name, age, disease });
      setName("");
      setAge("");
      setDisease("");
      await loadPatients();
    } catch (error) {
      console.error("Failed to add patient", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deletePatient(id);
      await loadPatients();
    } catch (error) {
      console.error("Failed to delete patient", error);
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>HealthCare +</h1>
        <p>Premium Patient Management System</p>
      </header>

      <section className="card">
        <form className="form-group" onSubmit={handleAdd}>
          <input
            placeholder="Patient Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            placeholder="Age"
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            required
          />
          <input
            placeholder="Disease"
            value={disease}
            onChange={(e) => setDisease(e.target.value)}
            required
          />
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? "Adding..." : "Add Patient"}
          </button>
        </form>
      </section>

      <section className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ margin: 0, fontSize: '1.5rem' }}>Patient Registry</h2>
          <span className="badge">{patients.length} Total Patients</span>
        </div>

        {patients.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#64748b', padding: '20px' }}>No patients found.</p>
        ) : (
          <ul className="patient-list">
            {patients.map((patient) => (
              <li key={patient._id} className="patient-item">
                <div className="patient-info">
                  <span className="patient-name">{patient.name}</span>
                  <span className="patient-details">
                    Age: {patient.age} • Condition: <strong>{patient.disease}</strong>
                  </span>
                </div>
                <button
                  className="btn-danger"
                  onClick={() => handleDelete(patient._id)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default App;