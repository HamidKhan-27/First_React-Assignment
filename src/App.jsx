import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
// import "./App.css";

const students = [
  { name: "Ali", batch: 22, isActive: true, id: "j1" },
  { name: "Ahmed", batch: 23, isActive: false, id: "j2" },
  { name: "Bilal", batch: 24, isActive: true, id: "j3" },
  { name: "Hamid", batch: 24, isActive: false, id: "j4" },
];
function App() {
  return (
    <>
      <h1>Students List</h1>
      <table
        style={{
          border: "1px solid gray",
          borderSpacing: "0px",
          borderCollapse: "separate",
          borderRadius: "10px",
        }}
      >
        <tr>
          <th style={{ padding: "10px" }}>Names</th>
          <th style={{ padding: "10px" }}>Batch</th>
          <th style={{ padding: "10px" }}>Status</th>
        </tr>

        {students.map(({ name, batch = 22, isActive }) => (
          <tr>
            <td style={{ border: "1px solid gray", padding: "8px" }}>{name}</td>

            <td style={{ border: "1px solid gray", padding: "8px" }}>
              {batch}
            </td>

            <td style={{ border: "1px solid gray", padding: "8px" }}>
              <button
                style={{
                  backgroundColor: isActive ? "#e81a1a" : "#14a917d8",
                  border: "none",
                  padding: "7px 12px",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                {isActive ? "Deactivate" : "Activate"}
              </button>
            </td>
          </tr>
        ))}
      </table>
    </>
  );
}

export default App;
