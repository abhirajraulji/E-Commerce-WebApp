import React, { useState } from "react";
import {
  Eye,
  EyeOff,
  User,
  Mail,
  Phone,
  MapPin,
  Globe,
  Calendar,
  Lock,
} from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
    phone_number: "",
    address: "",
    city: "",
    state: "",
    age: "",
    postal_code: "",
    country: "",
  });

  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async () => {
    setMessage("Creating your account...");
    try {
      const res = await axios.post(
        "http://localhost:8000/api/auth/register",
        formData
      );
      toast.success("Account created successfully!");
      setTimeout(() => {
        setMessage("Account created successfully! Welcome aboard! 🎉");
      }, 2000);
    } catch (error) {
      toast.error(error.response.data.message);
      console.log(error);
    }
  };

  const getFieldIcon = (fieldName) => {
    const icons = {
      full_name: User,
      email: Mail,
      password: Lock,
      phone_number: Phone,
      address: MapPin,
      city: MapPin,
      state: MapPin,
      age: Calendar,
      postal_code: MapPin,
      country: Globe,
    };
    return icons[fieldName] || User;
  };

  const leftFields = ["full_name", "email", "password", "phone_number", "age"];
  const rightFields = ["address", "city", "state", "postal_code", "country"];

  const renderField = (fieldName) => {
    const Icon = getFieldIcon(fieldName);
    const isRequired = ["full_name", "email", "password"].includes(fieldName);
    const isFocused = focusedField === fieldName;

    return (
      <div key={fieldName} className="mb-4">
        <label className="form-label text-capitalize fw-medium">
          {fieldName.replace("_", " ")}{" "}
          {isRequired && <span className="text-danger">*</span>}
        </label>
        <div className="input-group">
          <span className={`input-group-text ${isFocused ? "text-primary" : "text-muted"}`}>
            <Icon size={18} />
          </span>

          <input
            type={
              fieldName === "password"
                ? showPassword
                  ? "text"
                  : "password"
                : fieldName === "age"
                ? "number"
                : "text"
            }
            name={fieldName}
            value={formData[fieldName]}
            onChange={handleChange}
            onFocus={() => setFocusedField(fieldName)}
            onBlur={() => setFocusedField("")}
            required={isRequired}
            className="form-control"
            placeholder={`Enter your ${fieldName.replace("_", " ")}`}
          />

          {fieldName === "password" && (
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="container min-vh-100 d-flex align-items-center justify-content-center py-5">
      <div className="w-100" style={{ maxWidth: "1100px" }}>
        <div className="text-center mb-4">
          <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: 64, height: 64 }}>
            <User className="text-white" size={32} />
          </div>
          <h1 className="h3 fw-bold text-dark">Create Account</h1>
          <p className="text-muted">Fill in your details to get started</p>
        </div>

        <div className="card shadow-sm border-0">
          <div className="card-body p-4">
            <div className="row">
              <div className="col-lg-6">
                <h5 className="fw-semibold mb-3 text-dark">
                  <User size={18} className="me-1 text-primary" />
                  Personal Details
                </h5>
                <p className="text-muted small mb-4">
                  Your account and contact information
                </p>
                {leftFields.map(renderField)}
              </div>

              <div className="col-lg-6">
                <h5 className="fw-semibold mb-3 text-dark">
                  <MapPin size={18} className="me-1 text-primary" />
                  Address Details
                </h5>
                <p className="text-muted small mb-4">
                  Your location and contact details
                </p>
                {rightFields.map(renderField)}
              </div>
            </div>

            <div className="pt-3 mt-3 border-top">
              <button
                onClick={handleSubmit}
                className="btn btn-primary w-100 py-3 fw-semibold"
              >
                Create Account
              </button>
            </div>

            {message && (
              <div
                className={`alert mt-4 text-center fw-medium ${
                  message.includes("success")
                    ? "alert-success"
                    : message.includes("failed")
                    ? "alert-danger"
                    : "alert-info"
                }`}
              >
                {message}
              </div>
            )}
          </div>
        </div>

        <div className="text-center mt-3 text-muted">
          Already have an account?{" "}
          <a href="/login" className="text-primary fw-semibold text-decoration-none">
            Sign in
          </a>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
