import React, { useState, useContext } from "react";
import { UserContext } from "../context/UserContext";

export default function CreateUserForm() {
  const { users, setUsers } = useContext(UserContext);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: { name: "" }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setUsers([...users, { ...form, id: users.length + 1 }]);
    setForm({ name: "", email: "", phone: "", company: { name: "" } });
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        marginBottom: "20px",
        display: "grid",
        gap: "10px"
      }}
    >
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        required
      />
      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        required
      />
      <input
        placeholder="Phone"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
        required
      />
      <input
        placeholder="Company"
        value={form.company.name}
        onChange={(e) => setForm({ ...form, company: { name: e.target.value } })}
        required
      />
      <button type="submit">Add User</button>
    </form>
  );
}
