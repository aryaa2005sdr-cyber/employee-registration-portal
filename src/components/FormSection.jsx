import React, { useState, useEffect } from "react";
import { validateForm } from "../utils/validators";
import { buildPayload } from "../utils/payloadBuilder";

const initialState = {
  firstName: "",
  lastName: "",
  email: "",
  mobile: "",
  gender: "",
  department: "",
  joiningDate: "",
  dob: "",
  skills: [],
  address: ""
};

function FormSection({ employees, setEmployees, setPayload, editIndex, setEditIndex }) {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});

useEffect(() => {
  if (editIndex !== null) {
    setForm(employees[editIndex]);
  }
}, [editIndex, employees]);

const handleChange = (e) => {
  const { name, value } = e.target;

  console.log(`${name}:`, value);

  setForm({ ...form, [name]: value });
};

  return null;
}

export default FormSection;