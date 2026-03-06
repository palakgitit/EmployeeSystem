import EmployeeCard from "../component/EmployeeCard.jsx";

export default function EmployeeList({ employees, startEdit, deleteEmployee }) {
    if (employees.length === 0) return <p style={{ textAlign: "center" }}>No Employees Found</p>;

    return (
        <div className="employee-list">
            {employees.map(emp => (
                <EmployeeCard
                    key={emp.id}
                    emp={emp}
                    startEdit={startEdit}
                    deleteEmployee={deleteEmployee}
                />
            ))}
        </div>
    );
}