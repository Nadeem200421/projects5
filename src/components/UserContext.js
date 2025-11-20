import React, { createContext, useReducer } from "react";

// Initial users
const initialUsers = [
  { id: 1, name: "John Doe", email: "john@example.com" },
  { id: 2, name: "Jane Smith", email: "jane@example.com" },
];

// Reducer
const userReducer = (state, action) => {
  switch (action.type) {
    case "ADD_USER":
      return [...state, { id: Date.now(), ...action.payload }];
    case "REMOVE_USER":
      return state.filter(user => user.id !== action.payload);
    default:
      return state;
  }
};

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [users, dispatch] = useReducer(userReducer, initialUsers);
  return (
    <UserContext.Provider value={{ users, dispatch }}>
      {children}
    </UserContext.Provider>
  );
};
