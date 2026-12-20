import React, { useState } from "react";
import "./App.css";
import FormSection from "./components/FormSection";
import DataGrid from "./components/DataGrid";
import PayloadPreview from "./components/PayloadPreview";

function App() {
  const [employees, setEmployees] = useState([]);
  const [payload, setPayload] = useState(null);
  const [editIndex, setEditIndex] = useState(null);

  return (
    <div className="container">
      <h1 className="title">Employee Registration Portal</h1>

      <FormSection
        employees={employees}
        setEmployees={setEmployees}
        setPayload={setPayload}
        editIndex={editIndex}
        setEditIndex={setEditIndex}
      />

      <PayloadPreview payload={payload} />

      <DataGrid
        employees={employees}
        setEmployees={setEmployees}
        setEditIndex={setEditIndex}
      />
    </div>
  );
}

export default App;