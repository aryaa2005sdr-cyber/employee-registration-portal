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

const handleSkillChange = (e) => {
  const { value, checked } = e.target;

  let updatedSkills;

  if (checked) {
    updatedSkills = [...form.skills, value];
  } else {
    updatedSkills = form.skills.filter((skill) => skill !== value);
  }

  console.log("Selected Skills:", updatedSkills);

  setForm({ ...form, skills: updatedSkills });
};

const handleSubmit = (e) => {
  e.preventDefault();

  const validationErrors = validateForm(form);
  setErrors(validationErrors);

  if (Object.keys(validationErrors).length > 0) {
    console.log("Validation failed");
    return;
  }

  const payload = buildPayload(form);
  setPayload(payload);
}

export default FormSection;

