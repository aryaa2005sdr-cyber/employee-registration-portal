# Employee Registration Portal

## Overview
The Employee Registration Portal is a React-based web application designed to capture, validate, and manage employee information. It demonstrates core frontend concepts such as form handling, validation, state management, and dynamic rendering using a clean and modular structure.

---

## Objective
The objective of this project is to:

- Build a structured form for employee data entry  
- Implement input validation  
- Manage data using React state  
- Display submitted records in a tabular format  
- Provide edit and delete functionality  
- Maintain a clean and scalable code structure  

---

## Features

- Employee registration form with multiple input fields  
- Validation for required fields, email, and mobile number  
- Dropdowns for gender, department, and skills  
- Date inputs for joining date and date of birth  
- Payload preview before/after submission  
- Dynamic employee data grid  
- Edit and delete functionality  
- Clean and responsive user interface  

---

## Technologies Used

- React (Functional Components and Hooks)  
- JavaScript (ES6+)  
- HTML5  
- CSS3  

---

## Tools and Environment

- Visual Studio Code  
- Node.js and npm  
- Vite (for project setup and development server)  
- Browser Developer Tools (for debugging)  

---

## Approach

The application follows a component-based architecture:

- The form is handled in a dedicated component with controlled inputs  
- All form data is managed using a single state object  
- Validation logic is separated into a utility function  
- Payload construction is handled through a helper function  
- Data is stored in local state and rendered dynamically  
- Edit functionality pre-fills the form using existing data  
- Delete functionality removes records immutably  

---

## Validation Rules

- First Name and Last Name are required  
- Email must follow a valid format  
- Mobile number must be numeric and 10 digits  
- Department selection is mandatory  
- At least one skill must be selected  
- Address cannot be empty  

---

## Debugging Techniques

- Console logging to trace data flow  
- useEffect to monitor state updates  
- Browser Developer Tools for inspecting UI and errors  
- Breakpoints using VS Code  

---

## Challenges Faced

- Incorrect project setup and command usage  
- Form submission blocked due to validation errors  
- UI alignment and layout inconsistencies  
- Debugging issues with breakpoints in Vite  

---

## Solutions

- Ensured correct project directory before running commands  
- Implemented structured validation logic  
- Applied consistent CSS for layout and alignment  
- Configured debugging tools and used browser DevTools as fallback  

---

## Limitations

- Data is stored only in local state and is not persistent  
- No backend or API integration  
- Performance may degrade with a very large dataset  

---

## Future Enhancements

- Integration with backend APIs  
- Data persistence using local storage or database  
- Pagination for large datasets  
- Advanced UI frameworks for improved design  

---

## Conclusion

This project demonstrates a clear understanding of React fundamentals, including component-based architecture, state management, form validation, and debugging techniques. It is structured to be scalable, maintainable, and easy to understand.