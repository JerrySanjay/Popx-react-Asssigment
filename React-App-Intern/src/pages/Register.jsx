import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "",
  });

  
  const [showError, setShowError] = useState(false);

  
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  
  const handleSubmit = () => {
    const { name, phone, email, password, agency } = form;

    
    if (!name || !phone || !email || !password || !agency) {
      setShowError(true);
      setTimeout(() => setShowError(false), 3000);
      return;
    }

    
    navigate("/account");
  };

  return (
    <div className="container">
      {/* popup */}
      {showError && (
        <div className="alert">
          <span>⚠️ Fields are required!</span>
          <button onClick={() => setShowError(false)}>✕</button>
        </div>
      )}

       <h1>Create your </h1>
       <h1>PopX Account</h1>

      <label>Full Name *</label>
      <input
        type="text"
        name="name"
        placeholder="Enter your Name"
        onChange={handleChange}
      />

      <label>Phone number *</label>
      <input
        type="tel"
        name="phone"
        placeholder="Enter your phone number"
        onChange={handleChange}
      />

      <label>Email address *</label>
      <input
        type="email"
        name="email"
        placeholder="Enter your email address"
        onChange={handleChange}
      />

      <label>Password *</label>
      <input
        type="password"
        name="password"
        placeholder="Enter your password"
        onChange={handleChange}
      />

      <label>Company name</label>
      <input
        type="text"
        name="company"
        placeholder="Enter your company name"
        onChange={handleChange}
      />

      <p className="radio-label">Are you an Agency? *</p>

      <div className="radio-group">
        <label>
          <input
            type="radio"
            name="agency"
            value="yes"
            onChange={handleChange}
          />{" "}
          Yes
        </label>

        <label>
          <input
            type="radio"
            name="agency"
            value="no"
            onChange={handleChange}
          />{" "}
          No
        </label>
      </div>

      <button className="btn primary fixed" onClick={handleSubmit}>
        Create Account
      </button>
    </div>
  );
}

export default Register;

