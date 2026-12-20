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


    if (editIndex !== null) {
      const updated = [...employees];
      updated[editIndex] = form;
      setEmployees(updated);
      setEditIndex(null);
      console.log("Data updated successfully");
    } else {
      setEmployees([...employees, form]);
      console.log("Form submitted successfully");
    }

    console.log("Final Data:", form);

    setForm(initialState);
  };



  return (
    <form onSubmit={handleSubmit}>
      <label>First Name</label>
      <input name="firstName" value={form.firstName} onChange={handleChange} />
      <p>{errors.firstName}</p>

      <label>Last Name</label>
      <input name="lastName" value={form.lastName} onChange={handleChange} />
      <p>{errors.lastName}</p>

      <label>Email</label>
      <input name="email" value={form.email} onChange={handleChange} />
      <p>{errors.email}</p>

      <label>Mobile Number</label>
      <input name="mobile" value={form.mobile} onChange={handleChange} />
      <p>{errors.mobile}</p>

      <label>Gender</label>
      <select name="gender" value={form.gender} onChange={handleChange}>
        <option value="">Select Gender</option>
        <option>Male</option>
        <option>Female</option>
        <option>Other</option>
      </select>
      <p>{errors.gender}</p>

      <label>Department</label>
      <select name="department" value={form.department} onChange={handleChange}>
        <option value="">Select Department</option>
        <option>Engineering</option>
        <option>HR</option>
        <option>Marketing</option>
        <option>Finance</option>
      </select>
      <p>{errors.department}</p>

      <label>Joining Date</label>
      <input type="date" name="joiningDate" value={form.joiningDate} onChange={handleChange} />
      <p>{errors.joiningDate}</p>

      <label>Date of Birth</label>
      <input type="date" name="dob" value={form.dob} onChange={handleChange} />
      <p>{errors.dob}</p>

      <label>Skills</label>
      <div className="checkbox-group">
        {["React", "JavaScript", "Node.js"].map((skill) => (
          <label key={skill} className="checkbox-item">
            <input
              type="checkbox"
              value={skill}
              checked={form.skills.includes(skill)}
              onChange={handleSkillChange}
            />
            {skill}
          </label>
        ))}
      </div>
      <p>{errors.skills}</p>



      <label>Address</label>
      <textarea name="address" value={form.address} onChange={handleChange} />
      <p>{errors.address}</p>

      <button type="submit">Submit</button>
    </form>
  );
}

export default FormSection;
