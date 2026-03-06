import { useState, useEffect } from "react";
import EmployeeForm from "./component/EmployeeForm.jsx";
import EmployeeList from "./component/EmployeeList.jsx";
import "./App.css";

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const data = localStorage.getItem("employees");
    if (data) setEmployees(JSON.parse(data));
  }, []);

  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  const addEmployee = (emp) => setEmployees([...employees, { id: Date.now(), ...emp }]);
  const updateEmployee = (id, updated) => {
    setEmployees(employees.map(emp => emp.id === id ? { ...emp, ...updated } : emp));
    setEditId(null);
  };
  const deleteEmployee = (id) => setEmployees(employees.filter(emp => emp.id !== id));
  const startEdit = (id) => setEditId(id);
  const clearAll = () => { setEmployees([]); localStorage.removeItem("employees"); };

  const dashboard = {
    total: employees.length,
    last: employees.length ? employees[employees.length - 1].name : "-",
    active: employees.length
  };

  return (
    <div className="container">
      <h1>Employee Management</h1>
      <div className="dashboard">
        <div><strong>Total:</strong><br />{dashboard.total}</div>
        <div><strong>Last Added:</strong><br />{dashboard.last}</div>
        <div><strong>Active:</strong><br />{dashboard.active}</div>
      </div>
      <EmployeeForm
        addEmployee={addEmployee}
        editEmployee={employees.find(e => e.id === editId)}
        updateEmployee={updateEmployee}
      />
      {employees.length > 0 && <button className="clear" onClick={clearAll}>Clear All</button>}
      <EmployeeList
        employees={employees}
        deleteEmployee={deleteEmployee}
        startEdit={startEdit}
      />
    </div>
  );
}