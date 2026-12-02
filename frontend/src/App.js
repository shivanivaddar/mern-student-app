import React from "react";
import StudentForm from "./components/StudentForm";
import "./App.css";

export default function App() {
  return (
    <div className="App">
      <nav className="topbar" aria-label="Main navigation">
        <a className="brand" href="/" aria-label="Campus registry home">
          <span className="brand-mark" aria-hidden="true">C</span>
          <span>Campus <strong>Registry</strong></span>
        </a>
        <span className="topbar-label">ACADEMIC SERVICES</span>
      </nav>
      <StudentForm />
      <footer className="page-footer">CAMPUS REGISTRY <span>·</span> STUDENT RECORDS</footer>
    </div>
  );
}