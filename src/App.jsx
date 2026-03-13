// src/App.js
import React, { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import data from "./data/students.json";
import * as XLSX from "xlsx";

function App() {
  const [students, setStudents] = useState([]);
  const [editStudent, setEditStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setStudents(data);
      setLoading(false);
    }, 1000);
  }, []);

  const addStudent = (student) => {
    const newStudent = { ...student, id: Date.now() };
    setStudents([...students, newStudent]);
  };

  const updateStudent = (student) => {
    const updated = students.map((s) => (s.id === student.id ? student : s));
    setStudents(updated);
    setEditStudent(null);
  };

  const deleteStudent = (id) => {
    const filtered = students.filter((s) => s.id !== id);
    setStudents(filtered);
  };

  const downloadExcel = () => {
    const dataToExport = students.map(({ name, email, age }) => ({
      Name: name,
      Email: email,
      Age: age,
    }));

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Students");
    XLSX.writeFile(workbook, "students.xlsx");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <header className="max-w-4xl mx-auto mb-6 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-700">Students Dashboard</h1>
        <button
          onClick={downloadExcel}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded shadow"
        >
          Download Excel
        </button>
      </header>

      {/* Form */}
      <StudentForm
        addStudent={addStudent}
        updateStudent={updateStudent}
        editStudent={editStudent}
      />

      {/* Table */}
      <div className="max-w-4xl mx-auto mt-6">
        <StudentTable
          students={students}
          setEditStudent={setEditStudent}
          deleteStudent={deleteStudent}
          loading={loading}
        />
      </div>
    </div>
  );
}

export default App;