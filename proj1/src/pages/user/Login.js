import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Login.css";

// Axios instance with credentials
const api = axios.create({
  baseURL: "https://joi-unmutant-trickishly.ngrok-free.dev",
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
    'ngrok-skip-browser-warning': 'true',
  },
  withCredentials: true, // important for CSRF/session
});

const Login = ({ setUser }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage("");

    try {
      console.log("Fetching CSRF cookie...");
      // Step 1: Get CSRF cookie
      await api.get("/sanctum/csrf-cookie");

      console.log("Attempting login...");
      // Step 2: Post login data
      const res = await api.post("/api/login", { email, password });
      const data = res.data;
      console.log("Login response:", data);

      if (res.status === 200 && data.token) {
        setMessage("✅ Login successful!");

        const userData = {
          id: data.user?.id,
          name: data.user?.name || email.split("@")[0],
          email: data.user?.email || email,
          token: data.token,
          role: data.user?.isAdmin || data.user?.role === "admin" ? "admin" : "user",
        };

        // Save user data locally
        localStorage.setItem("user", JSON.stringify(userData));
        api.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
        setUser(userData);

        // Navigate based on role
        setTimeout(() => {
          if (userData.role === "admin") navigate("/admin/dashboard");
          else navigate("/symptomform");
        }, 500);

      } else {
        setMessage(`❌ Login failed: ${data.message || "Invalid credentials"}`);
      }

    } catch (err) {
      console.error("Login error:", err);

      if (err.response) {
        const status = err.response.status;

        if (status === 419) {
          setMessage("❌ Session expired. Please refresh and try again.");
        } else if (status === 401) {
          setMessage("❌ Invalid email or password.");
        } else if (status === 422) {
          const errors = err.response.data.errors;
          if (errors) {
            const errorMessages = Object.values(errors).flat();
            setMessage(`❌ ${errorMessages.join(", ")}`);
          } else {
            setMessage(`❌ ${err.response.data.message || "Invalid credentials"}`);
          }
        } else {
          setMessage(`❌ ${err.response.data?.message || "Login failed"}`);
        }
      } else if (err.request) {
        setMessage("❌ Cannot connect to server. Check your internet connection.");
      } else {
        setMessage("❌ An unexpected error occurred. Please try again.");
      }

    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Login</h2>
        <form onSubmit={handleLogin} className="login-form">
          <label htmlFor="email" className="login-label">Email address</label>
          <input
            type="email"
            id="email"
            className="login-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            disabled={isLoading}
          />

          <label htmlFor="password" className="login-label">Password</label>
          <input
            type="password"
            id="password"
            className="login-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
            disabled={isLoading}
          />

          <button type="submit" className="btn-green" disabled={isLoading}>
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>

        {message && <div className="login-message">{message}</div>}

        <p className="login-footer">
          Forgot password? <a href="/forgot-password">Click here</a>
          <br />
          Don't have an account? <a href="/register">Register</a>
        </p>
      </div>
    </div>
  );
};

export default Login;



// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import "./Login.css";

// // Configure axios instance
// const api = axios.create({
//   baseURL: "https://joi-unmutant-trickishly.ngrok-free.dev",
//   headers: {
//     'Accept': 'application/json',
//     'Content-Type': 'application/json',
//     'ngrok-skip-browser-warning': 'true'
//   }
// });

// const Login = ({ setUser }) => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setMessage("");

//     try {
//       console.log("Attempting login...");
      
//       const res = await api.post("/api/login", {
//         email,
//         password,
//       });

//       const data = res.data;
//       console.log("Login response:", data);

//       if (res.status === 200 && data.token) {
//         setMessage("✅ Login successful!");
        
//         const userData = {
//           id: data.user?.id,
//           name: data.user?.name || email.split("@")[0],
//           email: data.user?.email || email,
//           token: data.token,
//           role: data.user?.isAdmin || data.user?.role === "admin" ? "admin" : "user",
//         };

//         // Store user data and token
//         localStorage.setItem("user", JSON.stringify(userData));
        
//         // Set authorization header for future requests
//         api.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
        
//         setUser(userData);

//         // Navigate based on role
//         setTimeout(() => {
//           if (userData.role === "admin") {
//             navigate("/admin/dashboard");
//           } else {
//             navigate("/symptomform");
//           }
//         }, 500);
        
//       } else {
//         setMessage(`❌ Login failed: ${data.message || "Invalid credentials"}`);
//       }
//     } catch (err) {
//       console.error("Login error:", err);
      
//       if (err.response) {
//         console.error("Error response:", err.response.data);
        
//         if (err.response.status === 422) {
//           // Validation errors
//           const errors = err.response.data.errors;
//           if (errors) {
//             const errorMessages = Object.values(errors).flat();
//             setMessage(`❌ ${errorMessages.join(', ')}`);
//           } else {
//             setMessage(`❌ ${err.response.data.message || "Invalid credentials"}`);
//           }
//         } else if (err.response.status === 401) {
//           setMessage("❌ Invalid email or password.");
//         } else if (err.response.status === 419) {
//           setMessage("❌ Session expired. Please try again.");
//         } else {
//           const errorMsg = err.response.data?.message || "Login failed";
//           setMessage(`❌ ${errorMsg}`);
//         }
//       } else if (err.request) {
//         setMessage("❌ Cannot connect to server. Please check your connection.");
//       } else {
//         setMessage("❌ An error occurred. Please try again.");
//       }
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="login-container">
//       <div className="login-card">
//         <h2 className="login-title">Login</h2>
//         <form onSubmit={handleLogin} className="login-form">
//           <label className="login-label" htmlFor="email">
//             Email address
//           </label>
//           <input
//             type="email"
//             id="email"
//             className="login-input"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             placeholder="Enter your email"
//             required
//             disabled={isLoading}
//           />
//           <label className="login-label" htmlFor="password">
//             Password
//           </label>
//           <input
//             type="password"
//             id="password"
//             className="login-input"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             placeholder="Enter your password"
//             required
//             disabled={isLoading}
//           />
//           <button type="submit" className="btn-green" disabled={isLoading}>
//             {isLoading ? "Logging in..." : "Login"}
//           </button>
//         </form>
//         {message && <div className="login-message">{message}</div>}
//         <p className="login-footer">
//           Forgot password? <a href="/forgot-password">Click here</a>
//           <br />
//           Don't have an account? <a href="/register">Register</a>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;

// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import "./Login.css";

// // Configure axios instance
// const api = axios.create({
//   baseURL: "https://joi-unmutant-trickishly.ngrok-free.dev",
//   headers: {
//     'Accept': 'application/json',
//     'Content-Type': 'application/json',
//     'ngrok-skip-browser-warning': 'true'
//   }
// });

// const Login = ({ setUser }) => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setMessage("");

//     try {
//       console.log("Attempting login...");
      
//       const res = await api.post("/api/login", {
//         email,
//         password,
//       });

//       const data = res.data;
//       console.log("Login response:", data);

//       if (res.status === 200 && data.token) {
//         setMessage("✅ Login successful!");
        
//         const userData = {
//           id: data.user?.id,
//           name: data.user?.name || email.split("@")[0],
//           email: data.user?.email || email,
//           token: data.token,
//           role: data.user?.isAdmin || data.user?.role === "admin" ? "admin" : "user",
//         };

//         // Store user data and token
//         localStorage.setItem("user", JSON.stringify(userData));
        
//         // Set authorization header for future requests
//         api.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
        
//         setUser(userData);

//         // Navigate based on role
//         setTimeout(() => {
//           if (userData.role === "admin") {
//             navigate("/admin/dashboard");
//           } else {
//             navigate("/symptomform");
//           }
//         }, 500);
        
//       } else {
//         setMessage(`❌ Login failed: ${data.message || "Invalid credentials"}`);
//       }
//     } catch (err) {
//       console.error("Login error:", err);
      
//       if (err.response) {
//         console.error("Error response:", err.response.data);
        
//         if (err.response.status === 422) {
//           // Validation errors
//           const errors = err.response.data.errors;
//           if (errors) {
//             const errorMessages = Object.values(errors).flat();
//             setMessage(`❌ ${errorMessages.join(', ')}`);
//           } else {
//             setMessage(`❌ ${err.response.data.message || "Invalid credentials"}`);
//           }
//         } else if (err.response.status === 401) {
//           setMessage("❌ Invalid email or password.");
//         } else if (err.response.status === 419) {
//           setMessage("❌ Session expired. Please try again.");
//         } else {
//           const errorMsg = err.response.data?.message || "Login failed";
//           setMessage(`❌ ${errorMsg}`);
//         }
//       } else if (err.request) {
//         setMessage("❌ Cannot connect to server. Please check your connection.");
//       } else {
//         setMessage("❌ An error occurred. Please try again.");
//       }
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="login-container">
//       <div className="login-card">
//         <h2 className="login-title">Login</h2>
//         <form onSubmit={handleLogin} className="login-form">
//           <label className="login-label" htmlFor="email">
//             Email address
//           </label>
//           <input
//             type="email"
//             id="email"
//             className="login-input"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             placeholder="Enter your email"
//             required
//             disabled={isLoading}
//           />
//           <label className="login-label" htmlFor="password">
//             Password
//           </label>
//           <input
//             type="password"
//             id="password"
//             className="login-input"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             placeholder="Enter your password"
//             required
//             disabled={isLoading}
//           />
//           <button type="submit" className="btn-green" disabled={isLoading}>
//             {isLoading ? "Logging in..." : "Login"}
//           </button>
//         </form>
//         {message && <div className="login-message">{message}</div>}
//         <p className="login-footer">
//           Forgot password? <a href="/forgot-password">Click here</a>
//           <br />
//           Don't have an account? <a href="/register">Register</a>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;

// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import "./Login.css";

// // Configure axios defaults for token-based auth
// const api = axios.create({
//   baseURL: "https://joi-unmutant-trickishly.ngrok-free.dev",
//   headers: {
//     'Accept': 'application/json',
//     'Content-Type': 'application/json',
//     'ngrok-skip-browser-warning': 'true',
//   }
// });

// // Add token to requests if available
// api.interceptors.request.use((config) => {
//   const user = JSON.parse(localStorage.getItem('user') || '{}');
//   if (user.token) {
//     config.headers.Authorization = `Bearer ${user.token}`;
//   }
//   return config;
// });

// const Login = ({ setUser }) => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setMessage("");

//     try {
//       console.log("Attempting login...");
      
//       const res = await api.post("/api/login", {
//         email,
//         password,
//       });

//       const data = res.data;

//       if (res.status === 200 && data.token) {
//         setMessage("✅ Login successful!");
        
//         const userData = {
//           name: data.user?.name || email.split("@")[0],
//           email: data.user?.email || email,
//           token: data.token,
//           role: data.user?.isAdmin || data.user?.role === "admin" ? "admin" : "user",
//         };

//         localStorage.setItem("user", JSON.stringify(userData));
//         setUser(userData);

//         if (userData.role === "admin") {
//           navigate("/admin/dashboard");
//         } else {
//           navigate("/symptomform");
//         }
//       } else {
//         setMessage(`❌ Login failed: ${data.message || "Invalid credentials"}`);
//       }
//     } catch (err) {
//       console.error("Login error:", err);
//       console.error("Error response:", err.response);
      
//       if (err.response) {
//         const errorMsg = err.response.data?.message || err.response.data?.error || "Invalid credentials";
//         setMessage(`❌ ${errorMsg}`);
//       } else if (err.request) {
//         setMessage("❌ Cannot connect to server. Please check your connection.");
//       } else {
//         setMessage("❌ An error occurred. Please try again.");
//       }
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="login-container">
//       <div className="login-card">
//         <h2 className="login-title">Login</h2>
//         <form onSubmit={handleLogin} className="login-form">
//           <label className="login-label" htmlFor="email">
//             Email address
//           </label>
//           <input
//             type="email"
//             id="email"
//             className="login-input"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             placeholder="Enter your email"
//             required
//             disabled={isLoading}
//           />
//           <label className="login-label" htmlFor="password">
//             Password
//           </label>
//           <input
//             type="password"
//             id="password"
//             className="login-input"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             placeholder="Enter your password"
//             required
//             disabled={isLoading}
//           />
//           <button type="submit" className="btn-green" disabled={isLoading}>
//             {isLoading ? "Logging in..." : "Login"}
//           </button>
//         </form>
//         {message && <div className="login-message">{message}</div>}
//         <p className="login-footer">
//           Forgot password? <a href="/forgot-password">Click here</a>
//           <br />
//           Don't have an account? <a href="/register">Register</a>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;

// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import "./Login.css";

// // Configure axios defaults
// const api = axios.create({
//   baseURL: "https://joi-unmutant-trickishly.ngrok-free.dev",
//   withCredentials: true,
//   headers: {
//     'Accept': 'application/json',
//     'Content-Type': 'application/json',
//     'ngrok-skip-browser-warning': 'true',
//     'X-Requested-With': 'XMLHttpRequest'  // Important for Laravel
//   }
// });

// const Login = ({ setUser }) => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setMessage("");

//     try {
//       // First, get CSRF cookie from Sanctum
//       console.log("Fetching CSRF cookie...");
//       await api.get("/sanctum/csrf-cookie");
      
//       // Small delay to ensure cookie is set
//       await new Promise(resolve => setTimeout(resolve, 100));

//       console.log("Attempting login...");
//       // Then attempt login
//       const res = await api.post("/api/login", {
//         email,
//         password,
//       });

//       const data = res.data;

//       if (res.status === 200) {
//         setMessage("✅ Login successful!");
        
//         const userData = {
//           name: data.user?.name || email.split("@")[0],
//           email: data.user?.email || email,
//           token: data.token,
//           role: data.user?.isAdmin || data.user?.role === "admin" ? "admin" : "user",
//         };

//         localStorage.setItem("user", JSON.stringify(userData));
//         setUser(userData);

//         if (userData.role === "admin") {
//           navigate("/admin/dashboard");
//         } else {
//           navigate("/symptomform");
//         }
//       } else {
//         setMessage(`❌ Login failed: ${data.message || "Invalid credentials"}`);
//       }
//     } catch (err) {
//       console.error("Login error:", err);
//       console.error("Error response:", err.response);
      
//       if (err.response) {
//         // Server responded with an error
//         const errorMsg = err.response.data?.message || err.response.data?.error || "Invalid credentials";
//         setMessage(`❌ ${errorMsg}`);
//       } else if (err.request) {
//         // Request was made but no response received
//         setMessage("❌ Cannot connect to server. Please check your connection and try again.");
//       } else {
//         // Something else happened
//         setMessage("❌ An error occurred. Please try again.");
//       }
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="login-container">
//       <div className="login-card">
//         <h2 className="login-title">Login</h2>
//         <form onSubmit={handleLogin} className="login-form">
//           <label className="login-label" htmlFor="email">
//             Email address
//           </label>
//           <input
//             type="email"
//             id="email"
//             className="login-input"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             placeholder="Enter your email"
//             required
//             disabled={isLoading}
//           />
//           <label className="login-label" htmlFor="password">
//             Password
//           </label>
//           <input
//             type="password"
//             id="password"
//             className="login-input"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             placeholder="Enter your password"
//             required
//             disabled={isLoading}
//           />
//           <button type="submit" className="btn-green" disabled={isLoading}>
//             {isLoading ? "Logging in..." : "Login"}
//           </button>
//         </form>
//         {message && <div className="login-message">{message}</div>}
//         <p className="login-footer">
//           Forgot password? <a href="/forgot-password">Click here</a>
//           <br />
//           Don't have an account? <a href="/register">Register</a>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;

// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import "./Login.css";

// // Configure axios defaults
// const api = axios.create({
//   baseURL: "https://joi-unmutant-trickishly.ngrok-free.dev",
//   withCredentials: true,
//   headers: {
//     'Accept': 'application/json',
//     'Content-Type': 'application/json',
//     'ngrok-skip-browser-warning': 'true'  // Skip ngrok warning page
//   }
// });

// const Login = ({ setUser }) => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setMessage("");

//     try {
//       // First, get CSRF cookie from Sanctum
//       await api.get("/sanctum/csrf-cookie");

//       // Then attempt login
//       const res = await api.post("/api/login", {
//         email,
//         password,
//       });

//       const data = res.data;

//       if (res.status === 200) {
//         setMessage("✅ Login successful!");
        
//         const userData = {
//           name: data.user?.name || email.split("@")[0],
//           email: data.user?.email || email,
//           token: data.token,
//           role: data.user?.isAdmin || data.user?.role === "admin" ? "admin" : "user",
//         };

//         localStorage.setItem("user", JSON.stringify(userData));
//         setUser(userData);

//         if (userData.role === "admin") {
//           navigate("/admin/dashboard");
//         } else {
//           navigate("/symptomform");
//         }
//       } else {
//         setMessage(`❌ Login failed: ${data.message || "Invalid credentials"}`);
//       }
//     } catch (err) {
//       console.error("Login error:", err);
//       console.error("Error details:", err.response || err.message);
      
//       if (err.response) {
//         // Server responded with an error
//         const errorMsg = err.response.data?.message || err.response.data?.error || "Invalid credentials";
//         setMessage(`❌ ${errorMsg}`);
//       } else if (err.request) {
//         // Request was made but no response received
//         setMessage("❌ Cannot connect to server. Please check your connection and try again.");
//       } else {
//         // Something else happened
//         setMessage("❌ An error occurred. Please try again.");
//       }
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="login-container">
//       <div className="login-card">
//         <h2 className="login-title">Login</h2>
//         <form onSubmit={handleLogin} className="login-form">
//           <label className="login-label" htmlFor="email">
//             Email address
//           </label>
//           <input
//             type="email"
//             id="email"
//             className="login-input"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             placeholder="Enter your email"
//             required
//             disabled={isLoading}
//           />
//           <label className="login-label" htmlFor="password">
//             Password
//           </label>
//           <input
//             type="password"
//             id="password"
//             className="login-input"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             placeholder="Enter your password"
//             required
//             disabled={isLoading}
//           />
//           <button type="submit" className="btn-green" disabled={isLoading}>
//             {isLoading ? "Logging in..." : "Login"}
//           </button>
//         </form>
//         {message && <div className="login-message">{message}</div>}
//         <p className="login-footer">
//           Forgot password? <a href="/forgot-password">Click here</a>
//           <br />
//           Don't have an account? <a href="/register">Register</a>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;

// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import "./Login.css";

// // Configure axios defaults
// axios.defaults.baseURL = "https://joi-unmutant-trickishly.ngrok-free.dev";
// axios.defaults.withCredentials = true;
// axios.defaults.headers.common['Accept'] = 'application/json';
// axios.defaults.headers.common['Content-Type'] = 'application/json';

// const Login = ({ setUser }) => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setMessage("");

//     try {
//       // First, get CSRF cookie from Sanctum
//       await axios.get("/sanctum/csrf-cookie");

//       // Then attempt login
//       const res = await axios.post("/api/login", {
//         email,
//         password,
//       });

//       const data = res.data;

//       if (res.status === 200) {
//         setMessage("✅ Login successful!");
        
//         const userData = {
//           name: data.user?.name || email.split("@")[0],
//           email: data.user?.email || email,
//           token: data.token,
//           role: data.user?.isAdmin || data.user?.role === "admin" ? "admin" : "user",
//         };

//         localStorage.setItem("user", JSON.stringify(userData));
//         setUser(userData);

//         if (userData.role === "admin") {
//           navigate("/admin/dashboard");
//         } else {
//           navigate("/symptomform");
//         }
//       } else {
//         setMessage(`❌ Login failed: ${data.message || "Invalid credentials"}`);
//       }
//     } catch (err) {
//       console.error("Login error:", err);
      
//       if (err.response) {
//         // Server responded with an error
//         const errorMsg = err.response.data?.message || err.response.data?.error || "Invalid credentials";
//         setMessage(`❌ ${errorMsg}`);
//       } else if (err.request) {
//         // Request was made but no response received
//         setMessage("❌ Cannot connect to server. Please check your connection.");
//       } else {
//         // Something else happened
//         setMessage("❌ An error occurred. Please try again.");
//       }
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="login-container">
//       <div className="login-card">
//         <h2 className="login-title">Login</h2>
//         <form onSubmit={handleLogin} className="login-form">
//           <label className="login-label" htmlFor="email">
//             Email address
//           </label>
//           <input
//             type="email"
//             id="email"
//             className="login-input"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             placeholder="Enter your email"
//             required
//             disabled={isLoading}
//           />
//           <label className="login-label" htmlFor="password">
//             Password
//           </label>
//           <input
//             type="password"
//             id="password"
//             className="login-input"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             placeholder="Enter your password"
//             required
//             disabled={isLoading}
//           />
//           <button type="submit" className="btn-green" disabled={isLoading}>
//             {isLoading ? "Logging in..." : "Login"}
//           </button>
//         </form>
//         {message && <div className="login-message">{message}</div>}
//         <p className="login-footer">
//           Forgot password? <a href="/forgot-password">Click here</a>
//           <br />
//           Don't have an account? <a href="/register">Register</a>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;


// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import "./Login.css";

// const Login = ({ setUser }) => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();

//     try {
//       // Ensure Axios sends cookies for cross-origin requests
//       axios.defaults.withCredentials = true;

//       // Step 1: Get CSRF cookie from Laravel Sanctum
//       await axios.get(
//         "https://joi-unmutant-trickishly.ngrok-free.dev/sanctum/csrf-cookie"
//       );

//       // Step 2: Send login request
//       const res = await axios.post(
//         "https://joi-unmutant-trickishly.ngrok-free.dev/api/login",
//         { email, password },
//         { withCredentials: true } // Important for cross-origin cookies
//       );

//       const data = res.data;

//       if (res.status === 200) {
//         setMessage("✅ Login successful!");

//         const userData = {
//           name: data.user?.name || email.split("@")[0],
//           email: data.user?.email || email,
//           token: data.token,
//           role:
//             data.user?.isAdmin || data.user?.role === "admin"
//               ? "admin"
//               : "user",
//         };

//         localStorage.setItem("user", JSON.stringify(userData));
//         setUser(userData);

//         if (userData.role === "admin") {
//           navigate("/admin/dashboard");
//         } else {
//           navigate("/symptomform");
//         }
//       } else {
//         setMessage(`❌ Login failed: ${data.message || "Invalid credentials"}`);
//       }
//     } catch (err) {
//       console.error("Login error:", err);
//       setMessage("❌ An error occurred. Please try again.");
//     }
//   };

//   return (
//     <div className="login-container">
//       <div className="login-card">
//         <h2 className="login-title">Login</h2>
//         <form onSubmit={handleLogin} className="login-form">
//           <label className="login-label" htmlFor="email">
//             Email address
//           </label>
//           <input
//             type="email"
//             id="email"
//             className="login-input"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             placeholder="Enter your email"
//             required
//           />

//           <label className="login-label" htmlFor="password">
//             Password
//           </label>
//           <input
//             type="password"
//             id="password"
//             className="login-input"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             placeholder="Enter your password"
//             required
//           />

//           <button type="submit" className="btn-green">
//             Login
//           </button>
//         </form>

//         {message && <div className="login-message">{message}</div>}

//         <p className="login-footer">
//           Forgot password? <a href="/forgot-password">Click here</a>
//           <br />
//           Don’t have an account? <a href="/register">Register</a>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;


// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios"; // Import axios
// import "./Login.css";

// const Login = ({ setUser }) => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();

//     try {
//       axios.defaults.withCredentials = true; // Important
//       const res = await axios.post("https://joi-unmutant-trickishly.ngrok-free.dev/api/login", {
//         email,
//         password,
//       });

//       const data = res.data;

//       if (res.status === 200) {
//         setMessage("✅ Login successful!");

//         const userData = {
//           name: data.user?.name || email.split("@")[0],
//           email: data.user?.email || email,
//           token: data.token,
//           role: data.user?.isAdmin || data.user?.role === "admin" ? "admin" : "user",
//         };

//         localStorage.setItem("user", JSON.stringify(userData));
//         setUser(userData);

//         if (userData.role === "admin") {
//           navigate("/admin/dashboard");
//         } else {
//           navigate("/symptomform");
//         }
//       } else {
//         setMessage(`❌ Login failed: ${data.message || "Invalid credentials"}`);
//       }
//     } catch (err) {
//       console.error("Login error:", err);
//       setMessage("❌ An error occurred. Please try again.");
//     }
//   };

//   return (
//     <div className="login-container">
//       <div className="login-card">
//         <h2 className="login-title">Login</h2>
//         <form onSubmit={handleLogin} className="login-form">
//           <label className="login-label" htmlFor="email">
//             Email address
//           </label>
//           <input
//             type="email"
//             id="email"
//             className="login-input"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             placeholder="Enter your email"
//             required
//           />

//           <label className="login-label" htmlFor="password">
//             Password
//           </label>
//           <input
//             type="password"
//             id="password"
//             className="login-input"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             placeholder="Enter your password"
//             required
//           />

//           <button type="submit" className="btn-green">
//             Login
//           </button>
//         </form>

//         {message && <div className="login-message">{message}</div>}

//         <p className="login-footer">
//           Forgot password? <a href="/forgot-password">Click here</a>
//           <br />
//           Don’t have an account? <a href="/register">Register</a>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./Login.css";

// const Login = ({ setUser }) => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await fetch("https://joi-unmutant-trickishly.ngrok-free.dev/api/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, password }),
//       });

//       const data = await res.json();

//       if (res.ok) {
//         setMessage("✅ Login successful!");

//         const userData = {
//           name: data.user?.name || email.split("@")[0],
//           email: data.user?.email || email,
//           token: data.token,
//           // role: data.user?.isAdmin ? "admin" : "user", // ✅ unified role field
//           role: data.user?.isAdmin || data.user?.role === "admin" ? "admin" : "user",

//         };

//         localStorage.setItem("user", JSON.stringify(userData));
//         setUser(userData);

//         // Redirect based on role
//         if (userData.role === "admin") {
//           navigate("/admin/dashboard");
//         } else {
//           navigate("/symptomform");
//         }
//       } else {
//         setMessage(`❌ Login failed: ${data.message || "Invalid credentials"}`);
//       }
//     } catch (err) {
//       console.error("Login error:", err);
//       setMessage("❌ An error occurred. Please try again.");
//     }
//   };

//   return (
//     <div className="login-container">
//       <div className="login-card">
//         <h2 className="login-title">Login</h2>
//         <form onSubmit={handleLogin} className="login-form">
//           <label className="login-label" htmlFor="email">
//             Email address
//           </label>
//           <input
//             type="email"
//             id="email"
//             className="login-input"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             placeholder="Enter your email"
//             required
//           />

//           <label className="login-label" htmlFor="password">
//             Password
//           </label>
//           <input
//             type="password"
//             id="password"
//             className="login-input"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             placeholder="Enter your password"
//             required
//           />

//           <button type="submit" className="btn-green">
//             Login
//           </button>
//         </form>

//         {message && <div className="login-message">{message}</div>}

//         <p className="login-footer">
//           Forgot password? <a href="/forgot-password">Click here</a>
//           <br />
//           Don’t have an account? <a href="/register">Register</a>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;


// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const Login = ({ setUser }) => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await fetch("http://localhost:5000/api/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, password }),
//       });
//       const data = await res.json();

//       if (res.ok) {
//         localStorage.setItem("user", JSON.stringify(data.user));
//         setUser(data.user);

//         // redirect based on role
//         if (data.user.role === "admin") navigate("/admin/dashboard");
//         else navigate("/symptomform");
//       } else {
//         setError(data.message || "Login failed");
//       }
//     } catch (err) {
//       setError("Server error");
//       console.error(err);
//     }
//   };

//   return (
//     <div className="login-container">
//       <h2>Login</h2>
//       <form onSubmit={handleLogin}>
//         <input 
//           type="email" 
//           placeholder="Email" 
//           value={email} 
//           onChange={e => setEmail(e.target.value)} 
//           required 
//         />
//         <input 
//           type="password" 
//           placeholder="Password" 
//           value={password} 
//           onChange={e => setPassword(e.target.value)} 
//           required 
//         />
//         <button type="submit">Login</button>
//         {error && <p className="error-msg">{error}</p>}
//       </form>
//     </div>
//   );
// };

// export default Login;


// // src/pages/user/Login.js
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const Login = ({ setUser }) => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await fetch("http://localhost:5000/api/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, password }),
//       });
//       const data = await response.json();

//       if (response.ok) {
//         // store user including role
//         localStorage.setItem("user", JSON.stringify(data.user));
//         setUser(data.user);

//         // redirect based on role
//         if (data.user.role === "admin") {
//           navigate("/admin/dashboard");
//         } else {
//           navigate("/symptomform");
//         }
//       } else {
//         setError(data.message || "Login failed");
//       }
//     } catch (err) {
//       setError("Server error. Try again.");
//       console.error(err);
//     }
//   };

//   return (
//     <div className="login-container">
//       <h2>Login</h2>
//       <form onSubmit={handleLogin}>
//         <input 
//           type="email" 
//           placeholder="Email" 
//           value={email}
//           onChange={e => setEmail(e.target.value)}
//           required
//         />
//         <input 
//           type="password" 
//           placeholder="Password" 
//           value={password}
//           onChange={e => setPassword(e.target.value)}
//           required
//         />
//         <button type="submit">Login</button>
//         {error && <p className="error-msg">{error}</p>}
//       </form>
//     </div>
//   );
// };

// export default Login;


// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./Login.css"; // Reuse your login styles

// const Login = ({ setUser }) => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();

//     try {
//       // const res = await fetch("https://your-backend/api/login", {
//       //   method: "POST",
//       const res = await fetch("https://joi-unmutant-trickishly.ngrok-free.dev/api/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, password }),
//       });

//       const data = await res.json();

//       if (res.ok) {
//         setMessage("✅ Login successful!");

//         const userData = {
//           name: data.user?.name || email.split("@")[0],
//           email: data.user?.email || email,
//           token: data.token,
//           isAdmin: data.user?.isAdmin || false, // Important flag for admin
//         };

//         localStorage.setItem("user", JSON.stringify(userData));
//         setUser(userData);

//         // Redirect based on role
//         if (userData.isAdmin) {
//           navigate("/admin/dashboard");
//         } else {
//           navigate("/symptomform");
//         }
//       } else {
//         setMessage(`❌ Login failed: ${data.message || "Invalid credentials"}`);
//       }
//     } catch (err) {
//       console.error("Login error:", err);
//       setMessage("❌ An error occurred. Please try again.");
//     }
//   };

//   return (
//     <div className="login-container">
//       <div className="login-card">
//         <h2 className="login-title">Login</h2>
//         <form onSubmit={handleLogin} className="login-form">
//           <label className="login-label" htmlFor="email">
//             Email address
//           </label>
//           <input
//             type="email"
//             id="email"
//             className="login-input"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             placeholder="Enter your email"
//             required
//           />

//           <label className="login-label" htmlFor="password">
//             Password
//           </label>
//           <input
//             type="password"
//             id="password"
//             className="login-input"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             placeholder="Enter your password"
//             required
//           />

//           <button type="submit" className="btn-green">
//             Login
//           </button>
//         </form>

//         {message && <div className="login-message">{message}</div>}

//         <p className="login-footer">
//           Forgot password? <a href="/forgot-password">Click here</a>
//           <br />
//           Don’t have an account? <a href="/register">Register</a>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;


// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import './Login.css'; // Reuse your login styles

// const Login = ({ setUser }) => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [message, setMessage] = useState('');
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await fetch('https://joi-unmutant-trickishly.ngrok-free.dev/api/login', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email, password }),
//       });

//       const data = await res.json();

//       if (res.ok) {
//         setMessage('✅ Login successful!');

//         const userData = {
//           name: data.user?.name || email.split('@')[0],
//           email: data.user?.email || email,
//           token: data.token,
//         };

//         localStorage.setItem('user', JSON.stringify(userData));
//         setUser(userData);

//         setTimeout(() => navigate('/symptomform'), 1000);
//       } else {
//         setMessage(`❌ Login failed: ${data.message || 'Invalid credentials'}`);
//       }
//     } catch (err) {
//       console.error('Login error:', err);
//       setMessage('❌ An error occurred. Please try again.');
//     }
//   };

//   return (
//     <div className="login-container">
//       <div className="login-card">
//         <h2 className="login-title">Login</h2>
//         <form onSubmit={handleLogin} className="login-form">
//           <label className="login-label" htmlFor="email">Email address</label>
//           <input
//             type="email"
//             id="email"
//             className="login-input"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             placeholder="Enter your email"
//             required
//           />

//           <label className="login-label" htmlFor="password">Password</label>
//           <input
//             type="password"
//             id="password"
//             className="login-input"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             placeholder="Enter your password"
//             required
//           />

//           <button type="submit" className="btn-green">Login</button>
//         </form>

//         {message && <div className="login-message">{message}</div>}

//         <p className="login-footer">
//           Forgot password? <a href="/forgot-password">Click here</a><br />
//           Don’t have an account? <a href="/register">Register</a>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;


// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import './Login.css'; // Your external CSS file

// const Login = ({ setUser }) => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [message, setMessage] = useState('');
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await fetch('https://joi-unmutant-trickishly.ngrok-free.dev/api/login', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email, password }),
//       });

//       const data = await res.json();

//       if (res.ok) {
//         setMessage('✅ Login successful!');

//         const userData = {
//           name: data.user?.name || email.split('@')[0],
//           email: data.user?.email || email,
//           token: data.token,
//         };

//         localStorage.setItem('user', JSON.stringify(userData));
//         setUser(userData);

//         setTimeout(() => navigate('/symptomform'), 1000);
//       } else {
//         setMessage(`❌ Login failed: ${data.message || 'Invalid credentials'}`);
//       }
//     } catch (err) {
//       console.error('Login error:', err);
//       setMessage('❌ An error occurred. Please try again.');
//     }
//   };

//   return (
//     <div className="login-container">
//       <div className="login-card">
//         <h2 className="login-title"> Login</h2>
//         <form onSubmit={handleLogin} className="login-form">
//           <label className="login-label" htmlFor="email">Email address</label>
//           <input
//             type="email"
//             id="email"
//             className="login-input"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             placeholder="Enter your email"
//             required
//           />

//           <label className="login-label" htmlFor="password">Password</label>
//           <input
//             type="password"
//             id="password"
//             className="login-input"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             placeholder="Enter your password"
//             required
//           />

//           <button type="submit" className="btn-green">Login</button>
//         </form>

//         {message && <div className="login-message">{message}</div>}

//         <p className="login-footer">
//           Forgot password? <a href="#">Click here</a><br />
//           Don’t have an account? <a href="/register">Register</a>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;


// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import 'bootstrap/dist/css/bootstrap.min.css';
// // import SymptomForm from './SymptomForm';
// const Login = ({ setUser }) => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [message, setMessage] = useState('');
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await fetch('https://joi-unmutant-trickishly.ngrok-free.dev/api/login', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email, password }),
//       });

//       const data = await res.json();

//       if (res.ok) {
//         setMessage('✅ Login successful!');

//         // Save user info (adjust fields based on your API)
//         const userData = {
//           name: data.user?.name || email.split('@')[0],
//           email: data.user?.email || email,
//           token: data.token, // store JWT if returned
//         };

//         localStorage.setItem('user', JSON.stringify(userData));
//         setUser(userData);

//         // Redirect to page
//         setTimeout(() => navigate('/symptomform'), 1000);
//       } else {
//         setMessage(`❌ Login failed: ${data.message || 'Invalid credentials'}`);
//       }
//     } catch (err) {
//       console.error('Login error:', err);
//       setMessage('❌ An error occurred. Please try again.');
//     }
//   };

//   return (
//     <div className="container d-flex justify-content-center align-items-center vh-100">
//       <div className="card p-4 shadow" style={{ width: '22rem' }}>
//         <h4 className="text-center mb-4">Login</h4>
//         <form onSubmit={handleLogin}>
//           <div className="mb-3">
//             <label htmlFor="email" className="form-label">Email address</label>
//             <input
//               type="email"
//               className="form-control"
//               id="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//               placeholder="Enter your email"
//             />
//           </div>
//           <div className="mb-3">
//             <label htmlFor="password" className="form-label">Password</label>
//             <input
//               type="password"
//               className="form-control"
//               id="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//               placeholder="Enter your password"
//             />
//           </div>
//           <button type="submit" className="btn btn-primary w-100">Login</button>
//         </form>

//         {message && <div className="alert alert-info mt-3">{message}</div>}

//         <p className="text-center mt-3">
//           Forgot password? <a href="#">Click here</a><br />
//           Don’t have an account? <a href="/register">Register</a>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;


// import React, { useState } from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css';

// const Login = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [message, setMessage] = useState('');

//   const handleLogin = async (e) => {
//     e.preventDefault();

//     try {
//       // const res = await fetch('http://192.168.1.10:8000/api/login', {
//             // const res = await fetch('http://192.168.1.65:8000/api/login', {
// // const res = await fetch('https://joi-unmutant-trickishly.ngrok-free.dev/api/register', {
// const res = await fetch('https://joi-unmutant-trickishly.ngrok-free.dev/api/login', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email, password }),
//       });

//       const data = await res.json();

//       if (res.ok) {
//         setMessage('✅ Login successful!');
//         console.log('User token:', data.token || data);  // If Laravel returns JWT or user info
//       } else {
//         setMessage(`❌ Login failed: ${data.message || 'Invalid credentials'}`);
//       }
//     } catch (err) {
//       console.error('Login error:', err);
//       setMessage('❌ An error occurred. Please try again.');
//     }
//   };

//   return (
//     <div className="container d-flex justify-content-center align-items-center vh-100">
//       <div className="card p-4 shadow" style={{ width: '22rem' }}>
//         <h4 className="text-center mb-4">Login</h4>
//         <form onSubmit={handleLogin}>
//           <div className="mb-3">
//             <label htmlFor="email" className="form-label">Email address</label>
//             <input
//               type="email"
//               className="form-control"
//               id="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//               placeholder="Enter your email"
//             />
//           </div>
//           <div className="mb-3">
//             <label htmlFor="password" className="form-label">Password</label>
//             <input
//               type="password"
//               className="form-control"
//               id="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//               placeholder="Enter your password"
//             />
//           </div>
//           <button type="submit" className="btn btn-primary w-100">Login</button>
//         </form>

//         {message && <div className="alert alert-info mt-3">{message}</div>}

//         <p className="text-center mt-3">
//           Forgot password? <a href="#">Click here</a><br />
//           Don’t have an account? <a href="/register">Register</a>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;




// import React from 'react';
// // index.js or App.js
// import 'bootstrap/dist/css/bootstrap.min.css';

// const Login = () => {
//   return (
//     <div className="container d-flex justify-content-center align-items-center vh-100">
//       <div className="card p-4 shadow" style={{ width: '22rem' }}>
//         <h4 className="text-center mb-4">Login</h4>
//         <form>
//           <div className="mb-3">
//             <label htmlFor="email" className="form-label">Email address</label>
//             <input type="email" className="form-control" id="email" placeholder="Enter your email" />
//           </div>
//           <div className="mb-3">
//             <label htmlFor="password" className="form-label">Password</label>
//             <input type="password" className="form-control" id="password" placeholder="Enter your password" />
//           </div>
//           <div className="mb-3 form-check">
//             <input type="checkbox" className="form-check-input" id="rememberMe" />
//             <label className="form-check-label" htmlFor="rememberMe">Remember me</label>
//           </div>
//           <button type="submit" className="btn btn-primary w-100">Login</button>
//         </form>
//         <p className="text-center mt-3">
//           Forgot password? <a href="#">Click here</a><br />
//           Don't have an account? <a href="#">Register</a>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;






// import React from 'react';

// const Login = () => {
//   return (
//     <div>
//       <h2>Login</h2>

//       <form>
//         <div className="mb-3">
//           <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
//           <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
//           <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
//         </div>

//         <div className="mb-3">
//           <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
//           <input type="password" className="form-control" id="exampleInputPassword1" />
//         </div>

//         <div className="mb-3 form-check">
//           <input type="checkbox" className="form-check-input" id="exampleCheck1" />
//           <label className="form-check-label" htmlFor="exampleCheck1">Check me out</label>
//         </div>

//         <button type="submit" className="btn btn-primary">Submit</button>
//       </form>
//     </div>
//   );
// };

// export default Login;



// // import React from 'react'

// // const Login = () => {
// //   return (
// //     <div>Login


// //         <form>
// //   <div class="mb-3">
// //     <label for="exampleInputEmail1" class="form-label">Email address</label>
// //     <input type="email" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp">
// //     <div id="emailHelp" class="form-text">We'll never share your email with anyone else.</div>
// //   </div>
// //   <div class="mb-3">
// //     <label for="exampleInputPassword1" class="form-label">Password</label>
// //     <input type="password" class="form-control" id="exampleInputPassword1">
// //   </div>
// //   <div class="mb-3 form-check">
// //     <input type="checkbox" class="form-check-input" id="exampleCheck1">
// //     <label class="form-check-label" for="exampleCheck1">Check me out</label>
// //   </div>
// //   <button type="submit" class="btn btn-primary">Submit</button>
// // </form>
// //     </div>
// //   )
// // }

// // export default Login