import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "10px", textAlign: "center", marginBottom: "20px" }}>
      <Link to="/home" style={{ margin: "0 10px" }}>Home</Link>
      <Link to="/users" style={{ margin: "0 10px" }}>Users</Link>
      <Link to="/profile/1" style={{ margin: "0 10px" }}>Profile</Link>
    </nav>
  );
}
