import React, { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";

export default function UserDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { users } = useContext(UserContext);

  const user = users.find((u) => u.id === parseInt(id));

  if (!user) return <p>User not found</p>;

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={() => navigate(-1)}>⬅ Back</button>
      <h1>{user.name}</h1>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
      <p>Company: {user.company?.name}</p>
      <p>Address: {`${user.address?.street}, ${user.address?.city}`}</p>
      <p>
        Geo Location: Lat {user.address?.geo?.lat}, Lng {user.address?.geo?.lng}
      </p>
    </div>
  );
}
