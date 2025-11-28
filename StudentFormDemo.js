import React, { useState } from "react";

// Custom Hook: useForm
function useForm(initialValues, onSubmit) {
  const [values, setValues] = useState(initialValues);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues({ ...values, [name]: value });
    console.log("Input Change:", name, value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", values);
    onSubmit(values);
  };

  return { values, handleChange, handleSubmit };
}

// Student Login Form
export default function App() {
  return (
    <div className="p-8 grid gap-10">
      <StudentLogin />
      <StudentRegister />
    </div>
  );
}

function StudentLogin() {
  const { values, handleChange, handleSubmit } = useForm(
    { email: "", password: "" },
    (data) => console.log("Login Data:", data)
  );

  return (
    <form
      onSubmit={handleSubmit}
      className="p-6 border rounded-2xl shadow grid gap-4 max-w-md"
    >
      <h2 className="text-xl font-bold">Student Login</h2>
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={values.email}
        onChange={handleChange}
        className="p-2 border rounded"
      />
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={values.password}
        onChange={handleChange}
        className="p-2 border rounded"
      />
      <button className="p-2 bg-blue-500 text-white rounded">Login</button>
    </form>
  );
}

// Student Registration Form
function StudentRegister() {
  const { values, handleChange, handleSubmit } = useForm(
    { name: "", email: "", password: "" },
    (data) => console.log("Registration Data:", data)
  );

  return (
    <form
      onSubmit={handleSubmit}
      className="p-6 border rounded-2xl shadow grid gap-4 max-w-md"
    >
      <h2 className="text-xl font-bold">Student Registration</h2>
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={values.name}
        onChange={handleChange}
        className="p-2 border rounded"
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={values.email}
        onChange={handleChange}
        className="p-2 border rounded"
      />
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={values.password}
        onChange={handleChange}
        className="p-2 border rounded"
      />
      <button className="p-2 bg-green-600 text-white rounded">Register</button>
    </form>
  );
}
