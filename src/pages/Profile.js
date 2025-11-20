import React, { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { UserContext } from "../components/UserContext";

export default function Profile() {
  const { id } = useParams();
  const { users } = useContext(UserContext);
  const navigate = useNavigate();

  const user = users.find(u => u.id === parseInt(id));

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      {user ? (
        <>
          <h2>User Profile</h2>
          <p>ID: {user.id}</p>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
        </>
      ) : (
        <h2>User not found</h2>
      )}
      <button onClick={() => navigate("/users")}>Back</button>
    </div>
  );
}
