export const buildPayload = (form) => {
  return {
    firstName: form.firstName,
    lastName: form.lastName,
    email: form.email,
    mobile: form.mobile,
    gender: form.gender,
    department: form.department,
    joiningDate: form.joiningDate,
    dob: form.dob,
    skills: form.skills, 
    address: form.address
  };
};