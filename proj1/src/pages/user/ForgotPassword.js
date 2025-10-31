import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css"; // Reuse login styles

const ForgotPassword = () => {
  const [step, setStep] = useState(1); // Step 1: enter email, Step 2: reset password
  const [email, setEmail] = useState("");
  const [code, setCode] = useState(""); // code sent to email
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // Step 1: send code to email
  const handleSendCode = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("https://your-backend/api/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage(`✅ Code sent to ${email}. Check your inbox.`);
        setStep(2); // go to reset password step
      } else {
        setMessage(`❌ ${data.message || "Failed to send code"}`);
      }
    } catch (err) {
      console.error(err);
      setMessage("❌ An error occurred. Try again.");
    }
  };

  // Step 2: reset password
  const handleResetPassword = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("https://your-backend/api/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code, newPassword }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("✅ Password reset successful. Redirecting to login...");
        setTimeout(() => navigate("/login"), 2000);
      } else {
        setMessage(`❌ ${data.message || "Failed to reset password"}`);
      }
    } catch (err) {
      console.error(err);
      setMessage("❌ An error occurred. Try again.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Forgot Password</h2>

        {step === 1 && (
          <form onSubmit={handleSendCode} className="login-form">
            <label className="login-label" htmlFor="email">Enter your email</label>
            <input
              type="email"
              id="email"
              className="login-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              required
            />
            <button type="submit" className="btn-green">Send Code</button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleResetPassword} className="login-form">
            <label className="login-label" htmlFor="code">Enter code sent to email</label>
            <input
              type="text"
              id="code"
              className="login-input"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Code"
              required
            />

            <label className="login-label" htmlFor="newPassword">New Password</label>
            <input
              type="password"
              id="newPassword"
              className="login-input"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="New password"
              required
            />

            <button type="submit" className="btn-green">Reset Password</button>
          </form>
        )}

        {message && <div className="login-message">{message}</div>}
      </div>
    </div>
  );
};

export default ForgotPassword;



// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./Login.css"; // reuse your login styles

// const ForgotPassword = () => {
//   const [step, setStep] = useState(1); // Step 1: enter email, Step 2: reset password
//   const [email, setEmail] = useState("");
//   const [code, setCode] = useState(""); // code sent to email
//   const [newPassword, setNewPassword] = useState("");
//   const [message, setMessage] = useState("");
//   const navigate = useNavigate();

//   // Step 1: send code to email
//   const handleSendCode = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await fetch("https://your-backend/api/forgot-password", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email }),
//       });

//       const data = await res.json();

//       if (res.ok) {
//         setMessage(`✅ Code sent to ${email}. Check your inbox.`);
//         setStep(2); // go to reset password step
//       } else {
//         setMessage(`❌ ${data.message || "Failed to send code"}`);
//       }
//     } catch (err) {
//       console.error(err);
//       setMessage("❌ An error occurred. Try again.");
//     }
//   };

//   // Step 2: reset password
//   const handleResetPassword = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await fetch("https://your-backend/api/reset-password", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, code, newPassword }),
//       });

//       const data = await res.json();

//       if (res.ok) {
//         setMessage("✅ Password reset successful. Redirecting to login...");
//         setTimeout(() => navigate("/login"), 2000);
//       } else {
//         setMessage(`❌ ${data.message || "Failed to reset password"}`);
//       }
//     } catch (err) {
//       console.error(err);
//       setMessage("❌ An error occurred. Try again.");
//     }
//   };

//   return (
//     <div className="login-container">
//       <div className="login-card">
//         <h2 className="login-title">Forgot Password</h2>

//         {step === 1 && (
//           <form onSubmit={handleSendCode} className="login-form">
//             <label className="login-label" htmlFor="email">Enter your email</label>
//             <input
//               type="email"
//               id="email"
//               className="login-input"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="Your email"
//               required
//             />
//             <button type="submit" className="btn-green">Send Code</button>
//           </form>
//         )}

//         {step === 2 && (
//           <form onSubmit={handleResetPassword} className="login-form">
//             <label className="login-label" htmlFor="code">Enter code sent to email</label>
//             <input
//               type="text"
//               id="code"
//               className="login-input"
//               value={code}
//               onChange={(e) => setCode(e.target.value)}
//               placeholder="Code"
//               required
//             />

//             <label className="login-label" htmlFor="newPassword">New Password</label>
//             <input
//               type="password"
//               id="newPassword"
//               className="login-input"
//               value={newPassword}
//               onChange={(e) => setNewPassword(e.target.value)}
//               placeholder="New password"
//               required
//             />

//             <button type="submit" className="btn-green">Reset Password</button>
//           </form>
//         )}

//         {message && <div className="login-message">{message}</div>}
//       </div>
//     </div>
//   );
// };

// export default ForgotPassword;
