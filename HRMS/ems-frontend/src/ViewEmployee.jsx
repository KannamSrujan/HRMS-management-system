import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";

function ViewEmployee() {

  const { id } = useParams();
  const [emp, setEmp] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:8080/api/employees/${id}`)
      .then(res => {setEmp(res.data)
    console.log(res.data)}
);
  }, [id]);

  if (!emp) return <p>Loading...</p>;

  return (
    <div style={{ padding: "30px" }}>
      <h2>Employee Details</h2>

      <div style={{
        border: "1px solid #ccc",
        padding: "20px",
        borderRadius: "10px",
        maxWidth: "400px"
      }}>
        <p><b>Name:</b> {emp.name}</p>
        <p><b>Email:</b> {emp.email}</p>
        <p><b>Phone:</b> {emp.phone}</p>
        <p><b>Department:</b> {emp.department}</p>
        <p><b>Role:</b> {emp.role}</p>
        <p><b>Salary:</b> {emp.salary}</p>
          <p><b>Gender:</b> {emp.gender}</p>
      </div>

      <br />
      <Link to="/employees">⬅ Back</Link>
    </div>
  );
}

export default ViewEmployee;