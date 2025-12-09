import { apiClient } from "../api";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function AddUser() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "age" ? value.replace(/\D/g, "") : value,
    }));
  };

  const validate = () => {
    const newErrors = {};
    const { name, age, city, state, pincode } = formData;

    if (!name.trim()) {
      newErrors.name = "Name is required";
    } else if (name.trim().length < 2 || name.trim().length > 100) {
      newErrors.name = "Name must be between 2 and 100 characters";
    }

    const ageNumber = Number(age);
    if (!age) {
      newErrors.age = "Age is required";
    } else if (Number.isNaN(ageNumber) || !Number.isInteger(ageNumber)) {
      newErrors.age = "Age must be a whole number";
    } else if (ageNumber < 0 || ageNumber > 120) {
      newErrors.age = "Age must be between 0 and 120";
    }

    if (!city.trim()) {
      newErrors.city = "City is required";
    }

    if (!state.trim()) {
      newErrors.state = "State is required";
    }

    if (!pincode.trim()) {
      newErrors.pincode = "Pincode is required";
    } else if (pincode.trim().length < 4 || pincode.trim().length > 10) {
      newErrors.pincode = "Pincode must be 4 to 10 characters";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await apiClient.post("/api/users", {
        ...formData,
        age: Number(formData.age),
      });

      // axios response OK is 2xx
      if (response.status < 200 || response.status >= 300) {
        throw new Error("Failed to add user");
      }

      toast.success("User added successfully");
      navigate("/list");
    } catch (err) {
      console.error("Add user error:", err);
      // For 401, axios sets err.response.status === 401
      if (err.response && err.response.status === 401) {
        toast.error("Not authorized. Please login first.");
      } else {
        toast.error(err.message || "Failed to add user");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <h1>Add User</h1>

      <form className="form" onSubmit={handleSubmit} noValidate>
        {/* Name */}
        <div className="form-group">
          <label className="form-label" htmlFor="name">
            Name
          </label>
          <input
            id="name"
            name="name"
            className={`form-input ${errors.name ? "input-error" : ""}`}
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <div className="error-text">{errors.name}</div>}
        </div>

        {/* Age */}
        <div className="form-group">
          <label className="form-label" htmlFor="age">
            Age
          </label>
          <input
            id="age"
            name="age"
            type="number"
            className={`form-input ${errors.age ? "input-error" : ""}`}
            value={formData.age}
            onChange={handleChange}
          />
          {errors.age && <div className="error-text">{errors.age}</div>}
        </div>

        {/* City */}
        <div className="form-group">
          <label className="form-label" htmlFor="city">
            City
          </label>
          <input
            id="city"
            name="city"
            className={`form-input ${errors.city ? "input-error" : ""}`}
            value={formData.city}
            onChange={handleChange}
          />
          {errors.city && <div className="error-text">{errors.city}</div>}
        </div>

        {/* State */}
        <div className="form-group">
          <label className="form-label" htmlFor="state">
            State
          </label>
          <input
            id="state"
            name="state"
            className={`form-input ${errors.state ? "input-error" : ""}`}
            value={formData.state}
            onChange={handleChange}
          />
          {errors.state && <div className="error-text">{errors.state}</div>}
        </div>

        {/* Pincode */}
        <div className="form-group">
          <label className="form-label" htmlFor="pincode">
            Pincode
          </label>
          <input
            id="pincode"
            name="pincode"
            className={`form-input ${errors.pincode ? "input-error" : ""}`}
            value={formData.pincode}
            onChange={handleChange}
          />
          {errors.pincode && (
            <div className="error-text">{errors.pincode}</div>
          )}
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={submitting}
        >
          {submitting ? "Saving..." : "Save"}
        </button>
      </form>
    </div>
  );
}
