import { Routes, Route } from "react-router-dom";
import AddEmployee from "./AddEmployee";
import EmployeeList from "./EmployeeList";
import ViewEmployee from "./ViewEmployee";

function App() {
  return (
    <Routes>
      <Route path="/" element={<AddEmployee />} />
      <Route path="/employees" element={<EmployeeList />} />
      <Route path="/employee/:id" element={<ViewEmployee />} />
    </Routes>
  );
}

export default App;