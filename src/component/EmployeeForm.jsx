import { useState, useEffect } from "react";

export default function EmployeeForm({ addEmployee, editEmployee, updateEmployee }) {
    const [form, setForm] = useState({ name: "", email: "", phone: "", salary: "", img: "" });

    useEffect(() => {
        if (editEmployee) {
            setForm({ name: editEmployee.name, email: editEmployee.email, phone: editEmployee.phone, salary: editEmployee.salary, img: editEmployee.img });
        } else {
            setForm({ name: "", email: "", phone: "", salary: "", img: "" });
        }
    }, [editEmployee]);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        const emp = { ...form, img: form.img || "https://via.placeholder.com/80" };
        if (editEmployee) updateEmployee(editEmployee.id, emp);
        else addEmployee(emp);
        setForm({ name: "", email: "", phone: "", salary: "", img: "" });
    };

    return (
        <form onSubmit={handleSubmit}>
            <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
            <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
            <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required />
            <input type="number" name="salary" placeholder="Salary" value={form.salary} onChange={handleChange} required />
            <input name="img" placeholder="Image URL (optional)" value={form.img} onChange={handleChange} />
            <button type="submit">{editEmployee ? "Update" : "Add"}</button>
        </form>
    );
}