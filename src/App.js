import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { UserProvider } from "./components/UserContext"; // components folder
import Navbar from "./components/Navbar";                // components folder
import Home from "./pages/Home";                        // pages folder
import Users from "./pages/Users";                      // pages folder
import Profile from "./pages/Profile";                  // pages folder

function App() {
  return (
    <UserProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/users" element={<Users />} />
          <Route path="/profile/:id" element={<Profile />} />
        </Routes>
      </Router>
    </UserProvider>
  );
}

export default App;
