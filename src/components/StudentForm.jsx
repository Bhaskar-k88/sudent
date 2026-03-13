// src/components/StudentForm.jsx
import React, { useState, useEffect } from "react";

const StudentForm = ({ addStudent, updateStudent, editStudent }) => {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    age: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editStudent) {
      setStudent(editStudent);
      setErrors({});
    }
  }, [editStudent]);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};
    if (!student.name.trim()) newErrors.name = "Name is required";
    if (!student.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(student.email)
    ) {
      newErrors.email = "Email is invalid";
    }
    if (!student.age) {
      newErrors.age = "Age is required";
    } else if (isNaN(student.age) || student.age <= 0) {
      newErrors.age = "Age must be a positive number";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (editStudent) {
      updateStudent(student);
    } else {
      addStudent(student);
      setStudent({ name: "", email: "", age: "" });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-lg shadow-md max-w-md mx-auto mt-6"
    >
      <h3 className="text-xl font-bold mb-4 text-gray-700">
        {editStudent ? "Edit Student" : "Add Student"}
      </h3>

      {/* Name */}
      <div className="mb-4">
        <label className="block mb-1 font-medium text-gray-600">Name</label>
        <input
          type="text"
          name="name"
          value={student.name}
          onChange={handleChange}
          className={`w-full px-3 py-2 border rounded ${
            errors.name ? "border-red-500" : "border-gray-300"
          }`}
        />
        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
      </div>

      {/* Email */}
      <div className="mb-4">
        <label className="block mb-1 font-medium text-gray-600">Email</label>
        <input
          type="email"
          name="email"
          value={student.email}
          onChange={handleChange}
          className={`w-full px-3 py-2 border rounded ${
            errors.email ? "border-red-500" : "border-gray-300"
          }`}
        />
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email}</p>
        )}
      </div>

      {/* Age */}
      <div className="mb-4">
        <label className="block mb-1 font-medium text-gray-600">Age</label>
        <input
          type="number"
          name="age"
          value={student.age}
          onChange={handleChange}
          className={`w-full px-3 py-2 border rounded ${
            errors.age ? "border-red-500" : "border-gray-300"
          }`}
        />
        {errors.age && <p className="text-red-500 text-sm mt-1">{errors.age}</p>}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded font-medium"
      >
        {editStudent ? "Update Student" : "Add Student"}
      </button>
    </form>
  );
};

export default StudentForm;