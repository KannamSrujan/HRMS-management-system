import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";

function AddEmployee() {

  const navigate = useNavigate();
  const location = useLocation();

  const [employee, setEmployee] = useState({
    name: "", email: "", phone: "", department: "", role: "",
    address: "", salary: "", gender: "", joiningDate: "", status: "Active" , 
  });

  useEffect(() => {
    if (location.state) {
      setEmployee(location.state); // edit data
    }
  }, []);

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (employee.id) {
      await axios.put(
        `http://localhost:8080/api/employees/${employee.id}`,
        employee
      );
      alert("Employee Updated!");
    } else {
      await axios.post("http://localhost:8080/api/employees", employee);
      alert("Employee Added!");
    }

    navigate("/employees"); // redirect
  };

  return (
    <div style={{ padding: "30px", maxWidth: "400px", margin: "auto" }}>
      <h2>Add / Edit Employee</h2>

      <form onSubmit={handleSubmit}>
        <input name="name" value={employee.name} onChange={handleChange} placeholder="Name" /><br /><br />
        <input name="email" value={employee.email} onChange={handleChange} placeholder="Email" /><br /><br />
        <input name="phone" value={employee.phone} onChange={handleChange} placeholder="Phone" /><br /><br />
        <input name="department" value={employee.department} onChange={handleChange} placeholder="Department" /><br /><br />
        <input name="role" value={employee.role} onChange={handleChange} placeholder="Role" /><br /><br />
        <input name="salary" value={employee.salary} onChange={handleChange} placeholder="Salary" /><br /><br />
        <input name="gender" value={employee.gender} onChange={handleChange} placeholder="gender" /><br /><br />

        <button type="submit">
          {employee.id ? "Update" : "Submit"}
        </button>
      </form>
    </div>
  );
}

export default AddEmployee;