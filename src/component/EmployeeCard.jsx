
export default function EmployeeCard({ emp, startEdit, deleteEmployee }) {
    return (
        <div className="employee-card">
            <img src={emp.img} alt={emp.name} />
            <h3>{emp.name}</h3>
            <p>Email: {emp.email}</p>
            <p>Phone: {emp.phone}</p>
            <p>Salary: ${emp.salary}</p>
            <button className="edit" onClick={() => startEdit(emp.id)}>Edit</button>
            <button className="delete" onClick={() => deleteEmployee(emp.id)}>Delete</button>
        </div>
    );
}