import React, { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";
import UserCard from "../components/UserCard";
import SearchBar from "../components/SearchBar";
import CreateUserForm from "../components/CreateUserForm";

export default function Dashboard() {
  const { users, loading, error } = useContext(UserContext);
  const [search, setSearch] = useState("");

  if (loading) return <p>Loading users...</p>;
  if (error) return <p>{error}</p>;

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>User Dashboard</h1>
      <SearchBar value={search} onChange={setSearch} />
      <CreateUserForm />
      <div
        style={{
          display: "grid",
          gap: "1rem",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))"
        }}
      >
        {filteredUsers.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}
