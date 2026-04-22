import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Anatomy from "./pages/Anatomy";
import Lab from "./pages/Lab";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/anatomy" element={<Anatomy />} />
        <Route path="/lab" element={<Lab />} />
      </Routes>
    </Router>
  );
}
