import { toast } from "react-toastify"
import cls from "./RegistrationForm.module.scss"
import { useState } from "react"

export const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
  });


  const onChange = (key, value) => {
    const label = key.charAt(0).toUpperCase() + key.slice(1);

    setFormData((prev) => ({
      ...prev,
      [key]: value
    }));
    setErrors((prev) =>
      value ? { ...prev, [key]: "" } : { ...prev, [key]: `${label} is required` } 
    );
  };

  function validateForm(email) {
    return /^[^\s@]{2,}@(gmail\.com|yahoo\.com|mail\.ru)$/.test(email);
  }

  function handleLogin() {

    if (!formData.name) {
      setErrors((prev) => ({
        ...prev,
        name: "Name is required"
      }));

    }

    if (!formData.email) {
      setErrors((prev) => ({
        ...prev,
        email: "Email is required"
      }));

    }

    if (!validateForm(formData.email)) {
      setErrors((prev) => ({
        ...prev,
        email: "Invalid email format"
      }));

    }

    if (!formData.password || formData.password.length < 6) {
      setErrors((prev) => ({
        ...prev,
        password: "Password is required and must be at least 6 characters long"
      }));

    }

    if (formData.name && formData.email && validateForm(formData.email) && formData.password.length >= 6) {
      console.log(formData);
      toast.success("Registration successful!");
    } else {
      toast.error("Error! Please check your input.");
    }

  }

  return (
    <div className={cls.auth_form}>
      <h2>Registration</h2>
      <div className={cls.input_block}>
        <h3
          className={`${errors.name ? cls.error : ""}`}
        >
          Name:
        </h3>
        <input
          className={`${cls.input} ${errors.name ? cls.error_input : ""}`}
          value={formData.name}
          type="text"
          placeholder='Your name'
          onChange={({ target }) => onChange("name", target.value)}
        />
        {errors.name && <span className={cls.error}>{errors.name}</span>}
      </div>
      <div className={cls.input_block}>
        <h3
          className={`${errors.email ? cls.error : ""}`}
        >
          Email:
        </h3>
        <input
          className={`${cls.input} ${errors.email ? cls.error_input : ""}`}
          value={formData.email}
          type="text"
          placeholder='Email'
          onChange={({ target }) => onChange("email", target.value)}
        />
        {errors.email && <span className={cls.error}>{errors.email}</span>}
      </div>
      <div className={cls.input_block}>
        <h3
          className={`${errors.password ? cls.error : ""}`}
        >
          Password:
        </h3>
        <input
          className={`${cls.input} ${errors.password ? cls.error_input : ""}`}
          value={formData.password}
          type="text" // type="password"
          placeholder='Password'
          onChange={({ target }) => onChange("password", target.value)}
        />
        {errors.password && <span className={cls.error}>{errors.password}</span>}
      </div>
      <button
        onClick={handleLogin}
      >
        Continue
      </button>
    </div>
  )
}

// Видео урок остановлен на 1:06:06 //