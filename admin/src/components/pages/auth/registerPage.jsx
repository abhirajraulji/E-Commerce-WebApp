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
      console.log(res);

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
      <div key={fieldName} className="space-y-2">
        <label className="block text-gray-700 font-medium capitalize">
          {fieldName.replace("_", " ")}
          {isRequired && <span className="text-red-500 ml-1">*</span>}
        </label>

        <div className="relative">
          <div
            className={`absolute left-3 top-1/2 transform -translate-y-1/2 transition-colors duration-200 ${
              isFocused ? "text-sky-500" : "text-gray-400"
            }`}
          >
            <Icon className="w-5 h-5" />
          </div>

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
            className={`w-full pl-12 pr-12 py-3 border-2 rounded-xl transition-all duration-200 focus:outline-none ${
              isFocused
                ? "border-sky-500 bg-sky-50"
                : "border-gray-200 bg-gray-50"
            } hover:border-sky-300`}
            placeholder={`Enter your ${fieldName.replace("_", " ")}`}
          />

          {fieldName === "password" && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-sky-500 transition-colors"
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-sky-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-sky-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Create Account
          </h1>
          <p className="text-gray-600">Fill in your details to get started</p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="border-b border-gray-200 pb-4 mb-6">
                <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                  <User className="w-5 h-5 text-sky-500" />
                  Personal Details
                </h2>
                <p className="text-gray-600 text-sm mt-1">
                  Your account and contact information
                </p>
              </div>

              {leftFields.map(renderField)}
            </div>

            <div className="space-y-6">
              <div className="border-b border-gray-200 pb-4 mb-6">
                <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-sky-500" />
                  Address Details
                </h2>
                <p className="text-gray-600 text-sm mt-1">
                  Your location and contact details
                </p>
              </div>

              {rightFields.map(renderField)}
            </div>
          </div>

          <div className="pt-8 mt-8 border-t border-gray-200">
            <button
              type="button"
              onClick={handleSubmit}
              className="w-full bg-sky-500 hover:bg-sky-600 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 hover:shadow-lg"
            >
              Create Account
            </button>
          </div>

          {message && (
            <div
              className={`mt-6 p-4 rounded-xl text-center font-medium ${
                message.includes("success")
                  ? "bg-green-50 text-green-700 border border-green-200"
                  : message.includes("failed")
                  ? "bg-red-50 text-red-700 border border-red-200"
                  : "bg-sky-50 text-sky-700 border border-sky-200"
              }`}
            >
              {message}
            </div>
          )}
        </div>

        <div className="text-center mt-6 text-gray-600">
          <p>
            Already have an account?{" "}
            <span className="text-sky-500 hover:text-sky-600 cursor-pointer font-medium">
              Sign in
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
