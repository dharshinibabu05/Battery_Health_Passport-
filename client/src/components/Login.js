import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

export default function Login({ setUser }) {
  const [data, setData] = useState({ evRegistrationNumber: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => setData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await API.post("/api/auth", data);

      // Store JWT token
      localStorage.setItem("token", res.data.token);

      // Store user and update App state
      if (res.data.user) {
        localStorage.setItem("user", JSON.stringify(res.data.user));
        setUser(res.data.user);
      }

      navigate("/dashboard"); // Redirect after login
    } catch (err) {
      const msg = err?.response?.data || "Login failed!";
      setError(typeof msg === "string" ? msg : "Login failed!");
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-5">
          <div className="card shadow-sm">
            <div className="card-body p-4">
              <h3 className="mb-4 text-center">Login to your Account</h3>
              {error && <div className="alert alert-danger">{error}</div>}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">EV Registration Number</label>
                  <input
                    type="text"
                    name="evRegistrationNumber"
                    className="form-control"
                    placeholder="Enter EV Registration Number"
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    name="password"
                    className="form-control"
                    placeholder="Min 6 characters"
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-success w-100">Sign In</button>
              </form>

              <div className="text-center mt-3">
                <p>Not Registered? <a href="/register" className="ms-2">Sign Up</a></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
