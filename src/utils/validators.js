export const validateForm = (form) => {
  let errors = {};

  if (!form.firstName || !form.firstName.trim()) errors.firstName = "Required";
  if (!form.lastName || !form.lastName.trim()) errors.lastName = "Required";

  if (!form.email.includes("@")) errors.email = "Invalid email";

  if (!/^\d{10}$/.test(form.mobile)) {
    errors.mobile = "10 digits required";
  }

  if (!form.gender) errors.gender = "Select gender";

  if (!form.department) errors.department = "Select department";

  if (!form.joiningDate) errors.joiningDate = "Required";

  if (!form.dob) errors.dob = "Required";

  if (!form.skills || form.skills.length === 0) {
    errors.skills = "Select at least one skill";
  }

  if (!form.address || !form.address.trim()) errors.address = "Required";

  return errors;
};