import React, { useContext, useRef, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../components/UserContext";

export default function Users() {
  const { users, dispatch } = useContext(UserContext);
  const nameRef = useRef();
  const emailRef = useRef();
  const navigate = useNavigate();

  const totalUsers = useMemo(() => users.length, [users]);

  const addUser = () => {
    const name = nameRef.current.value;
    const email = emailRef.current.value;
    if (name && email) {
      dispatch({ type: "ADD_USER", payload: { name, email } });
      nameRef.current.value = "";
      emailRef.current.value = "";
    }
  };

  const removeUser = (id) => {
    dispatch({ type: "REMOVE_USER", payload: id });
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>Users List (Total: {totalUsers})</h2>
      <div>
        <input ref={nameRef} placeholder="Name" />
        <input ref={emailRef} placeholder="Email" />
        <button onClick={addUser}>Add User</button>
      </div>
      <ul>
        {users.map(user => (
          <li key={user.id}>
            {user.name} - {user.email} {" "}
            <button onClick={() => navigate(`/profile/${user.id}`)}>View</button>{" "}
            <button onClick={() => removeUser(user.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
