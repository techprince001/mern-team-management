import { useState } from "react";
import axios from "axios";
import { Link, useLocation, useNavigate } from "react-router-dom";

function VerifyOTP() {
  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email || "";

  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerify = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      await axios.post(
        "http://localhost:5000/api/auth/verify-otp",
        { email, otp }
      );

      navigate("/login");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Verification failed"
      );
    } finally {
      setLoading(false);
    }
  };

  if (!email) {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <h1>Email Required</h1>
          <p>Please signup first to verify your email.</p>
          <Link to="/signup">Go to Signup</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="brand">TeamSpace</div>

        <h1>Verify Email</h1>
        <p className="subtitle">
          Enter the OTP sent to {email}
        </p>

        <form onSubmit={handleVerify}>
          <label>6-Digit OTP</label>

          <input
            type="text"
            inputMode="numeric"
            maxLength={6}
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) =>
              setOtp(e.target.value.replace(/\D/g, ""))
            }
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Verifying..." : "Verify Email"}
          </button>
        </form>

        {message && <p className="message">{message}</p>}

        <p className="footer-text">
          <Link to="/signup">Back to Signup</Link>
        </p>
      </div>
    </div>
  );
}

export default VerifyOTP;