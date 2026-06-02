import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function EmployeeList() {

  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();

  const fetchEmployees = async () => {
    const res = await axios.get("http://localhost:8080/api/employees");
    setEmployees(res.data);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      await axios.delete(`http://localhost:8080/api/employees/${id}`);
      fetchEmployees();
    }
  };

  const handleEdit = (emp) => {
    navigate("/", { state: emp });
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      
      <h2 style={{ textAlign: "center" }}>Employee List</h2>

      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <Link to="/">
          <button style={styles.addBtn}>➕ Add Employee</button>
        </Link>
      </div>

      {/* 🔥 CARD LIST INSTEAD OF TABLE */}
      <div style={styles.container}>
        {employees.map(emp => (
          <div key={emp.id} style={styles.card}>
            
            <h3>{emp.name}</h3>

            <div style={styles.actions}>
              
              <Link to={`/employee/${emp.id}`}>
                <button style={styles.viewBtn}>View</button>
              </Link>

              <button 
                style={styles.editBtn}
                onClick={() => handleEdit(emp)}
              >
                Edit
              </button>

              <button 
                style={styles.deleteBtn}
                onClick={() => handleDelete(emp.id)}
              >
                Delete
              </button>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 🔥 SIMPLE STYLES
const styles = {
  container: {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    justifyContent: "center"
  },
  card: {
    border: "1px solid #ddd",
    padding: "20px",
    borderRadius: "10px",
    width: "200px",
    textAlign: "center",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  },
  actions: {
    marginTop: "10px",
    display: "flex",
    justifyContent: "space-between"
  },
  addBtn: {
    padding: "10px 20px",
    background: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  },
  viewBtn: {
    background: "#2196F3",
    color: "white",
    border: "none",
    padding: "5px",
    borderRadius: "5px"
  },
  editBtn: {
    background: "#FFC107",
    border: "none",
    padding: "5px",
    borderRadius: "5px"
  },
  deleteBtn: {
    background: "#f44336",
    color: "white",
    border: "none",
    padding: "5px",
    borderRadius: "5px"
  }
};

export default EmployeeList;