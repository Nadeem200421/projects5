import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Welcome To My page</h1>
      <button onClick={() => navigate("/users")}>Add / Go to Users</button>
    </div>
  );
}
