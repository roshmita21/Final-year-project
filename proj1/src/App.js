import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import AdminRoute from "./routes/AdminRoute";

// User pages
import Homepage from "./pages/user/Homepage";
import Aboutus from "./pages/user/Aboutus";
import Contactus from "./pages/user/Contactus";
import Login from "./pages/user/Login";
import Register from "./pages/user/Register";
import SymptomForm from "./pages/user/SymptomForm";
import UserProfile from "./pages/user/UserProfile";
import PageNotFound from "./pages/user/PageNotFound";

// Admin pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminMessages from "./pages/admin/AdminMessages";
import AdminUsers from "./pages/admin/AdminUsers";

function App() {
  const [user, setUser] = useState(null);
  const [diagnosisResult, setDiagnosisResult] = useState(null);

  useEffect(() => {
    // Check if user is already logged in when the app loads
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  return (
    <Router>
      <Navbar user={user} setUser={setUser} />
      <div className="main-content">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Homepage />} />
          <Route path="/about" element={<Aboutus />} />
          <Route path="/contact" element={<Contactus />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/register" element={<Register />} />

          {/* User-only Routes */}
          <Route
            path="/symptomform"
            element={
              user && user.role === "user" ? (
                <SymptomForm
                  user={user}
                  diagnosisResult={diagnosisResult}
                  setDiagnosisResult={setDiagnosisResult}
                />
              ) : (
                <Login setUser={setUser} />
              )
            }
          />
          <Route
            path="/user-profile/:username"
            element={user ? <UserProfile user={user} /> : <Login setUser={setUser} />}
          />

          {/* Admin Routes */}
          <Route
            path="/admin/dashboard"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/messages"
            element={
              <AdminRoute>
                <AdminMessages />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <AdminRoute>
                <AdminUsers />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/user-profile/:username"
            element={
              <AdminRoute>
                <UserProfile user={user} />
              </AdminRoute>
            }
          />

          {/* 404 */}
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

// // src/App.js
// import React, { useState } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// // Components
// import Navbar from "./components/Navbar";
// import AdminRoute from "./routes/AdminRoute";

// // User pages
// import Homepage from "./pages/user/Homepage";
// import Aboutus from "./pages/user/Aboutus";
// import Contactus from "./pages/user/Contactus";
// import Login from "./pages/user/Login";
// import Register from "./pages/user/Register";
// import SymptomForm from "./pages/user/SymptomForm";
// import UserProfile from "./pages/user/UserProfile";
// import PageNotFound from "./pages/user/PageNotFound";

// // Admin pages
// import AdminDashboard from "./pages/admin/AdminDashboard";
// import AdminMessages from "./pages/admin/AdminMessages";
// import AdminUsers from "./pages/admin/AdminUsers";

// function App() {
//   const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));
//   const [diagnosisResult, setDiagnosisResult] = useState(null);

//   return (
//     <Router>
//       <Navbar user={user} setUser={setUser} />
//       <div className="main-content">
//         <Routes>
//           {/* Public Routes */}
//           <Route path="/" element={<Homepage />} />
//           <Route path="/about" element={<Aboutus />} />
//           <Route path="/contact" element={<Contactus />} />
//           <Route path="/login" element={<Login setUser={setUser} />} />
//           <Route path="/register" element={<Register />} />

//           {/* User-only Routes */}
//           <Route
//             path="/symptomform"
//             element={
//               user && user.role === "user" ? (
//                 <SymptomForm
//                   user={user}
//                   diagnosisResult={diagnosisResult}
//                   setDiagnosisResult={setDiagnosisResult}
//                 />
//               ) : (
//                 <Login setUser={setUser} />
//               )
//             }
//           />
//           <Route
//             path="/user-profile/:username"
//             element={user ? <UserProfile user={user} /> : <Login setUser={setUser} />}
//           />

//           {/* Admin Routes */}
//           <Route
//             path="/admin/dashboard"
//             element={
//               <AdminRoute>
//                 <AdminDashboard />
//               </AdminRoute>
//             }
//           />
//           <Route
//             path="/admin/messages"
//             element={
//               <AdminRoute>
//                 <AdminMessages />
//               </AdminRoute>
//             }
//           />
//           <Route
//             path="/admin/users"
//             element={
//               <AdminRoute>
//                 <AdminUsers />
//               </AdminRoute>
//             }
//           />
//           <Route
//             path="/admin/user-profile/:username"
//             element={
//               <AdminRoute>
//                 <UserProfile user={user} />
//               </AdminRoute>
//             }
//           />

//           {/* 404 */}
//           <Route path="*" element={<PageNotFound />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;



// // src/App.js
// import React, { useState } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// // Components
// import Navbar from "./components/Navbar";
// import AdminRoute from "./routes/AdminRoute";

// // User pages
// import Homepage from "./pages/user/Homepage";
// import Aboutus from "./pages/user/Aboutus";
// import Contactus from "./pages/user/Contactus";
// import Login from "./pages/user/Login";
// import Register from "./pages/user/Register";
// import SymptomForm from "./pages/user/SymptomForm";
// import UserReport from "./pages/user/UserReport";
// import PageNotFound from "./pages/user/PageNotFound";

// // Admin pages
// import AdminDashboard from "./pages/admin/AdminDashboard";
// import AdminMessages from "./pages/admin/AdminMessages";
// import AdminUsers from "./pages/admin/AdminUsers";

// function App() {
//   const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));
//   const [diagnosisResult, setDiagnosisResult] = useState(null);

//   return (
//     <Router>
//       <Navbar user={user} setUser={setUser} />
//       <div className="main-content">
//         <Routes>
//           {/* Public routes */}
//           <Route path="/" element={<Homepage />} />
//           <Route path="/about" element={<Aboutus />} />
//           <Route path="/contact" element={<Contactus />} />
//           <Route path="/login" element={<Login setUser={setUser} />} />
//           <Route path="/register" element={<Register />} />

//           {/* User-only routes */}
//           <Route
//             path="/symptomform"
//             element={
//               user && user.role === "user" ? (
//                 <SymptomForm
//                   user={user}
//                   diagnosisResult={diagnosisResult}
//                   setDiagnosisResult={setDiagnosisResult}
//                 />
//               ) : (
//                 <Login setUser={setUser} />
//               )
//             }
//           />
//           <Route
//             path="/user-report/:username"
//             element={user ? <UserReport user={user} /> : <Login setUser={setUser} />}
//           />

//           {/* Admin routes */}
//           <Route
//             path="/admin/dashboard"
//             element={
//               <AdminRoute>
//                 <AdminDashboard />
//               </AdminRoute>
//             }
//           />
//           <Route
//             path="/admin/messages"
//             element={
//               <AdminRoute>
//                 <AdminMessages />
//               </AdminRoute>
//             }
//           />
//           <Route
//             path="/admin/users"
//             element={
//               <AdminRoute>
//                 <AdminUsers />
//               </AdminRoute>
//             }
//           />
//           <Route
//             path="/admin/user-report/:username"
//             element={
//               <AdminRoute>
//                 <UserReport user={user} />
//               </AdminRoute>
//             }
//           />

//           {/* Catch-all */}
//           <Route path="*" element={<PageNotFound />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;


// // src/App.js

// import React, { useState } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// // Components
// import Navbar from "./components/Navbar";
// // import AdminRoute from "./components/AdminRoute";  // Import AdminRoute
// import AdminRoute from "./routes/AdminRoute";
// import UserReport from "./pages/user/UserReport";
// // User pages
// import Homepage from "./pages/user/Homepage";
// import Aboutus from "./pages/user/Aboutus";
// import Contactus from "./pages/user/Contactus";
// import Login from "./pages/user/Login";
// import Register from "./pages/user/Register";
// import SymptomForm from "./pages/user/SymptomForm";
// import PageNotFound from "./pages/user/PageNotFound";

// // Admin pages
// import AdminDashboard from "./pages/admin/AdminDashboard";
// import AdminMessages from "./pages/admin/AdminMessages";
// import AdminUsers from "./pages/admin/AdminUsers";

// function App() {
//   const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));
//   const [diagnosisResult, setDiagnosisResult] = useState(null);

//   return (
//     <Router>
//       <Navbar user={user} setUser={setUser} />
//       <div className="main-content">
//         <Routes>
//           <Route path="/" element={<Homepage />} />
//           <Route path="/about" element={<Aboutus />} />
//           <Route path="/contact" element={<Contactus />} />
//           <Route path="/login" element={<Login setUser={setUser} />} />
//           <Route path="/register" element={<Register />} />

//           {/* User-only route */}
//           <Route
//             path="/symptomform"
//             element={
//               user && user.role === "user" ? (
//                 <SymptomForm
//                   user={user}
//                   diagnosisResult={diagnosisResult}
//                   setDiagnosisResult={setDiagnosisResult}
//                 />
//               ) : (
//                 <Login setUser={setUser} />
//               )
//             }
//           />

//           {/* Admin routes */}
//           <Route
//             path="/admin/dashboard"
//             element={
//               <AdminRoute>
//                 <AdminDashboard />
//               </AdminRoute>
//             }
//           />
//           <Route
//             path="/admin/messages"
//             element={
//               <AdminRoute>
//                 <AdminMessages />
//               </AdminRoute>
//             }
//           />
//           <Route
//             path="/admin/users"
//             element={
//               <AdminRoute>
//                 <AdminUsers />
//               </AdminRoute>
//             }
//           />

//           <Route path="*" element={<PageNotFound />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;


// import React, { useState } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import Navbar from "./components/Navbar";

// // User pages
// import Homepage from "./pages/user/Homepage";
// import Aboutus from "./pages/user/Aboutus";
// import Contactus from "./pages/user/Contactus";
// import Login from "./pages/user/Login";
// import Register from "./pages/user/Register";
// import SymptomForm from "./pages/user/SymptomForm";
// import PageNotFound from "./pages/user/PageNotFound";

// // Admin pages
// import AdminDashboard from "./pages/admin/AdminDashboard";
// import AdminMessages from "./pages/admin/AdminMessages";
// import AdminUsers from "./pages/admin/AdminUsers";

// import AdminRoute from "./routes/AdminRoute";

// function App() {
//   const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));
//   const [diagnosisResult, setDiagnosisResult] = useState(null);

//   return (
//     <Router>
//       <Navbar user={user} setUser={setUser} />
//       <div className="main-content">
//         <Routes>
//           <Route path="/" element={<Homepage />} />
//           <Route path="/about" element={<Aboutus />} />
//           <Route path="/contact" element={<Contactus />} />
//           <Route path="/login" element={<Login setUser={setUser} />} />
//           <Route path="/register" element={<Register />} />

//           {/* User-only route */}
//           <Route
//             path="/symptomform"
//             element={
//               user && user.role === "user" ? (
//                 <SymptomForm
//                   user={user}
//                   diagnosisResult={diagnosisResult}
//                   setDiagnosisResult={setDiagnosisResult}
//                 />
//               ) : (
//                 <Login setUser={setUser} />
//               )
//             }
//           />

//           {/* Admin routes */}
//           <Route
//             path="/admin/dashboard"
//             element={
//               <AdminRoute>
//                 <AdminDashboard />
//               </AdminRoute>
//             }
//           />
//           <Route
//             path="/admin/messages"
//             element={
//               <AdminRoute>
//                 <AdminMessages />
//               </AdminRoute>
//             }
//           />
//           <Route
//             path="/admin/users"
//             element={
//               <AdminRoute>
//                 <AdminUsers />
//               </AdminRoute>
//             }
//           />

//           <Route path="*" element={<PageNotFound />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;



// import React, { useState } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import Navbar from "./components/Navbar";

// // User pages
// import Homepage from "./pages/user/Homepage";
// import Aboutus from "./pages/user/Aboutus";
// import Contactus from "./pages/user/Contactus";
// import Login from "./pages/user/Login";
// import Register from "./pages/user/Register";
// import SymptomForm from "./pages/user/SymptomForm";
// import PageNotFound from "./pages/user/PageNotFound";

// // Admin pages
// import AdminDashboard from "./pages/admin/AdminDashboard";
// import AdminMessages from "./pages/admin/AdminMessages";
// import AdminUsers from "./pages/admin/AdminUsers";

// import AdminRoute from "./routes/AdminRoute";

// function App() {
//   const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));
//   const [diagnosisResult, setDiagnosisResult] = useState(null);

//   return (
//     <Router>
//       <Navbar user={user} setUser={setUser} />
//       <div className="main-content">
//         <Routes>
//           <Route path="/" element={<Homepage />} />
//           <Route path="/about" element={<Aboutus />} />
//           <Route path="/contact" element={<Contactus />} />
//           <Route path="/login" element={<Login setUser={setUser} />} />
//           <Route path="/register" element={<Register />} />

//           {/* User-only route */}
//           <Route
//             path="/symptomform"
//             element={user && user.role === "user" ? (
//               <SymptomForm 
//                 user={user} 
//                 diagnosisResult={diagnosisResult} 
//                 setDiagnosisResult={setDiagnosisResult} 
//               />
//             ) : (
//               <Login setUser={setUser} />
//             )}
//           />

//           {/* Admin routes */}
//           <Route
//             path="/admin/dashboard"
//             element={<AdminRoute><AdminDashboard /></AdminRoute>}
//           />
//           <Route
//             path="/admin/messages"
//             element={<AdminRoute><AdminMessages /></AdminRoute>}
//           />
//           <Route
//             path="/admin/users"
//             element={<AdminRoute><AdminUsers /></AdminRoute>}
//           />

//           <Route path="*" element={<PageNotFound />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;



// // src/App.js
// import React, { useState } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import Navbar from "./components/Navbar";

// // User pages
// import Homepage from "./pages/user/Homepage";
// import Aboutus from "./pages/user/Aboutus";
// import Contactus from "./pages/user/Contactus";
// import Login from "./pages/user/Login";
// import Register from "./pages/user/Register";
// import SymptomForm from "./pages/user/SymptomForm";
// import PageNotFound from "./pages/user/PageNotFound";

// // Admin pages
// import AdminDashboard from "./pages/admin/AdminDashboard";
// import AdminMessages from "./pages/admin/AdminMessages";
// import AdminUsers from "./pages/admin/AdminUsers";

// import AdminRoute from "./routes/AdminRoute";

// import "./App.css";

// function App() {
//   const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));
//   const [diagnosisResult, setDiagnosisResult] = useState(null);

//   return (
//     <Router>
//       <Navbar user={user} setUser={setUser} />

//       <div className="main-content">
//         <Routes>
//           {/* Public routes */}
//           <Route path="/" element={<Homepage />} />
//           <Route path="/about" element={<Aboutus />} />
//           <Route path="/contact" element={<Contactus />} />
//           <Route path="/login" element={<Login setUser={setUser} />} />
//           <Route path="/register" element={<Register />} />

//           {/* User-only route */}
//           <Route
//             path="/symptomform"
//             element={
//               user && user.role === "user" ? (
//                 <SymptomForm
//                   user={user}
//                   diagnosisResult={diagnosisResult}
//                   setDiagnosisResult={setDiagnosisResult}
//                 />
//               ) : (
//                 <Login setUser={setUser} />
//               )
//             }
//           />

//           {/* Admin routes */}
//           <Route
//             path="/admin/dashboard"
//             element={
//               <AdminRoute>
//                 <AdminDashboard />
//               </AdminRoute>
//             }
//           />
//           <Route
//             path="/admin/messages"
//             element={
//               <AdminRoute>
//                 <AdminMessages />
//               </AdminRoute>
//             }
//           />
//           <Route
//             path="/admin/users"
//             element={
//               <AdminRoute>
//                 <AdminUsers />
//               </AdminRoute>
//             }
//           />

//           {/* Fallback */}
//           <Route path="*" element={<PageNotFound />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;
 
// import React, { useState } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import Navbar from "./components/Navbar";

// // User pages
// import Homepage from "./pages/user/Homepage";
// import Aboutus from "./pages/user/Aboutus";
// import Contactus from "./pages/user/Contactus";
// import Login from "./pages/user/Login";
// import Register from "./pages/user/Register";
// import SymptomForm from "./pages/user/SymptomForm";
// import PageNotFound from "./pages/user/PageNotFound";

// // Admin pages
// import AdminDashboard from "./pages/admin/AdminDashboard";
// import AdminMessages from "./pages/admin/AdminMessages";
// import AdminUsers from "./pages/admin/AdminUsers";

// import AdminRoute from "./routes/AdminRoute";

// import "./App.css";

// function App() {
//   const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));
//   const [diagnosisResult, setDiagnosisResult] = useState(null);

//   return (
//     <Router>
//       <Navbar user={user} setUser={setUser} />

//       <div className="main-content">
//         <Routes>
//           {/* Public routes */}
//           <Route path="/" element={<Homepage />} />
//           <Route path="/about" element={<Aboutus />} />
//           <Route path="/contact" element={<Contactus />} />
//           <Route path="/login" element={<Login setUser={setUser} />} />
//           <Route path="/register" element={<Register />} />

//           {/* User-only route */}
//           <Route
//             path="/symptomform"
//             element={
//               user && user.role === "user" ? (
//                 <SymptomForm
//                   user={user}
//                   diagnosisResult={diagnosisResult}
//                   setDiagnosisResult={setDiagnosisResult}
//                 />
//               ) : (
//                 <Login setUser={setUser} />
//               )
//             }
//           />

//           {/* Admin routes */}
//           <Route
//             path="/admin/dashboard"
//             element={
//               <AdminRoute>
//                 <AdminDashboard />
//               </AdminRoute>
//             }
//           />
//           <Route
//             path="/admin/messages"
//             element={
//               <AdminRoute>
//                 <AdminMessages />
//               </AdminRoute>
//             }
//           />
//           <Route
//             path="/admin/users"
//             element={
//               <AdminRoute>
//                 <AdminUsers />
//               </AdminRoute>
//             }
//           />

//           {/* Fallback */}
//           <Route path="*" element={<PageNotFound />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;

// import React, { useState } from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// import Aboutus from "./pages/user/Aboutus";
// import Contactus from "./pages/user/Contactus";
// import Homepage from "./pages/user/Homepage";
// import PageNotFound from "./pages/user/PageNotFound";
// import Login from "./pages/user/Login";
// import Register from "./pages/user/Register";
// import SymptomForm from "./pages/user/SymptomForm";

// import AdminDashboard from "./pages/admin/AdminDashboard";
// import AdminMessages from "./pages/admin/AdminMessages";
// import AdminUsers from "./pages/admin/AdminUsers";

// import AdminRoute from "./routes/AdminRoute";
// import Navbar from "./components/Navbar";
// import "./App.css";

// function App() {
//   const storedUser = localStorage.getItem("user");
//   const [user, setUser] = useState(storedUser ? JSON.parse(storedUser) : null);
//   const [diagnosisResult, setDiagnosisResult] = useState(null);

//   return (
//     <Router>
//       <Navbar user={user} setUser={setUser} />

//       <div className="main-content">
//         <Routes>
//           {/* Public Routes */}
//           <Route path="/" element={<Homepage />} />
//           <Route path="/about" element={<Aboutus />} />
//           <Route path="/contact" element={<Contactus />} />
//           <Route path="/login" element={<Login setUser={setUser} />} />
//           <Route path="/register" element={<Register />} />

//           {/* Protected SymptomForm (inline check) */}
//           <Route
//             path="/symptomform"
//             element={
//               user && user.name ? (
//                 <SymptomForm
//                   user={user}
//                   diagnosisResult={diagnosisResult}
//                   setDiagnosisResult={setDiagnosisResult}
//                 />
//               ) : (
//                 <Navigate to="/login" replace />
//               )
//             }
//           />

//           {/* Admin Routes */}
//           <Route
//             path="/admin/dashboard"
//             element={
//               <AdminRoute>
//                 <AdminDashboard />
//               </AdminRoute>
//             }
//           />
//           <Route
//             path="/admin/messages"
//             element={
//               <AdminRoute>
//                 <AdminMessages />
//               </AdminRoute>
//             }
//           />
//           <Route
//             path="/admin/users"
//             element={
//               <AdminRoute>
//                 <AdminUsers />
//               </AdminRoute>
//             }
//           />

//           {/* Fallback */}
//           <Route path="*" element={<PageNotFound />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;

// import React, { useState } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import Aboutus from "./pages/user/Aboutus";
// import Contactus from "./pages/user/Contactus";
// import Homepage from "./pages/user/Homepage";
// import PageNotFound from "./pages/user/PageNotFound";
// import Login from "./pages/user/Login";
// import Register from "./pages/user/Register";
// import SymptomForm from "./pages/user/SymptomForm";

// // Admin pages
// import AdminDashboard from "./pages/admin/AdminDashboard";
// import AdminMessages from "./pages/admin/AdminMessages";
// import AdminUsers from "./pages/admin/AdminUsers";

// import AdminRoute from "./routes/AdminRoute";

// import Navbar from "./components/Navbar";
// import "./App.css";

// function App() {
//   const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));

//   const [diagnosisResult, setDiagnosisResult] = useState(null);

//   return (
//     <Router>
//       <Navbar user={user} />

//       <div className="main-content">
//         <Routes>
//           {/* Public Routes */}
//           <Route path="/" element={<Homepage />} />
//           <Route path="/about" element={<Aboutus />} />
//           <Route path="/contact" element={<Contactus />} />
//           <Route path="/login" element={<Login setUser={setUser} />} />
//           <Route path="/register" element={<Register />} />
//           <Route
//             path="/symptomform"
//             element={
//               <SymptomForm
//                 user={user}
//                 diagnosisResult={diagnosisResult}
//                 setDiagnosisResult={setDiagnosisResult}
//               />
//             }
//           />

//           {/* Admin Routes */}
//           <Route
//             path="/admin/dashboard"
//             element={
//               <AdminRoute>
//                 <AdminDashboard />
//               </AdminRoute>
//             }
//           />
//           <Route
//             path="/admin/messages"
//             element={
//               <AdminRoute>
//                 <AdminMessages />
//               </AdminRoute>
//             }
//           />
//           <Route
//             path="/admin/users"
//             element={
//               <AdminRoute>
//                 <AdminUsers />
//               </AdminRoute>
//             }
//           />

//           {/* Fallback */}
//           <Route path="*" element={<PageNotFound />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;


// import React, { useState, useEffect } from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// // User Pages
// import Aboutus from "./pages/user/Aboutus";
// import Contactus from "./pages/user/Contactus";
// import Homepage from "./pages/user/Homepage";
// import PageNotFound from "./pages/user/PageNotFound";
// import Login from "./pages/user/Login";
// import Register from "./pages/user/Register";
// import SymptomForm from "./pages/user/SymptomForm";

// // Admin Pages
// import AdminDashboard from "./pages/admin/AdminDashboard";
// import AdminMessages from "./pages/admin/AdminMessages";
// import AdminUsers from "./pages/admin/AdminUsers";

// // Layouts & Components
// import Navbar from "./components/Navbar";
// import AdminLayout from "./layouts/AdminLayout";

// import "./App.css";

// function App() {
//   const [user, setUser] = useState(null);
//   const [diagnosisResult, setDiagnosisResult] = useState(null);

//   // Persist login on refresh
//   useEffect(() => {
//     const savedUser = JSON.parse(localStorage.getItem("user"));
//     if (savedUser) setUser(savedUser);
//   }, []);

//   return (
//     <Router>
//       <Navbar user={user} />

//       <div className="main-content">
//         <Routes>
//           {/* Test Route */}
//           <Route path="/test" element={<div>Test route works!</div>} />

//           {/* User Routes */}
//           <Route path="/" element={<Homepage />} />
//           <Route path="/about" element={<Aboutus />} />
//           <Route path="/contact" element={<Contactus />} />
//           <Route path="/login" element={<Login setUser={setUser} />} />
//           <Route path="/register" element={<Register />} />
//           <Route
//             path="/symptomform"
//             element={
//               user ? (
//                 <SymptomForm
//                   user={user}
//                   diagnosisResult={diagnosisResult}
//                   setDiagnosisResult={setDiagnosisResult}
//                 />
//               ) : (
//                 <Navigate to="/login" />
//               )
//             }
//           />

//           {/* Admin Routes */}
//           <Route
//             path="/admin/dashboard"
//             element={
//               user?.isAdmin ? (
//                 <AdminLayout>
//                   <AdminDashboard />
//                 </AdminLayout>
//               ) : (
//                 <Navigate to="/login" />
//               )
//             }
//           />
//           <Route
//             path="/admin/messages"
//             element={
//               user?.isAdmin ? (
//                 <AdminLayout>
//                   <AdminMessages />
//                 </AdminLayout>
//               ) : (
//                 <Navigate to="/login" />
//               )
//             }
//           />
//           <Route
//             path="/admin/users"
//             element={
//               user?.isAdmin ? (
//                 <AdminLayout>
//                   <AdminUsers />
//                 </AdminLayout>
//               ) : (
//                 <Navigate to="/login" />
//               )
//             }
//           />

//           {/* Fallback */}
//           <Route path="*" element={<PageNotFound />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;

// import React, { useState } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import Aboutus from "./pages/user/Aboutus";
// import Contactus from "./pages/user/Contactus";
// import Homepage from "./pages/user/Homepage";
// import PageNotFound from "./pages/user/PageNotFound";
// import Login from "./pages/user/Login";
// import Register from "./pages/user/Register";
// import SymptomForm from "./pages/user/SymptomForm";
// import ForgotPassword from "./pages/user/ForgotPassword"; // <-- import ForgotPassword
// import "./App.css";
// import Navbar from "./components/Navbar";

// function App() {
//   const [user, setUser] = useState(null);

//   // Diagnosis state
//   const [diagnosisResult, setDiagnosisResult] = useState(null);

//   return (
//     <Router>
//       <Navbar user={user} />

//       {/* Wrap routes inside main-content for navbar spacing */}
//       <div className="main-content">
//         <Routes>
//           {/* Test route */}
//           <Route path="/test" element={<div>Test route works!</div>} />

//           {/* User pages */}
//           <Route path="/" element={<Homepage />} />
//           <Route path="/about" element={<Aboutus />} />
//           <Route path="/contact" element={<Contactus />} />

//           {/* Authentication routes */}
//           <Route path="/login" element={<Login setUser={setUser} />} />
//           <Route path="/forgot-password" element={<ForgotPassword />} /> {/* Forgot password */}
//           <Route path="/register" element={<Register />} />

//           {/* Symptom Form route */}
//           <Route
//             path="/symptomform"
//             element={
//               <SymptomForm
//                 user={user}
//                 diagnosisResult={diagnosisResult}
//                 setDiagnosisResult={setDiagnosisResult}
//               />
//             }
//           />

//           {/* Catch-all 404 */}
//           <Route path="*" element={<PageNotFound />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;

// import React, { useState } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import Aboutus from "./pages/user/Aboutus";
// import Contactus from "./pages/user/Contactus";
// import Homepage from "./pages/user/Homepage";
// import PageNotFound from "./pages/user/PageNotFound";
// import Login from "./pages/user/Login";
// import Register from "./pages/user/Register";
// import SymptomForm from "./pages/user/SymptomForm";
// import "./App.css";
// import Navbar from "./components/Navbar";

// function App() {
//   const [user, setUser] = useState(null);

//   // Diagnosis state
//   const [diagnosisResult, setDiagnosisResult] = useState(null);

//   return (
//     <Router>
//       <Navbar user={user} />

//       {/* Wrap routes inside main-content for navbar spacing */}
//       <div className="main-content">
//         <Routes>
//           <Route path="/test" element={<div>Test route works!</div>} />

//           <Route path="/" element={<Homepage />} />
//           <Route path="/about" element={<Aboutus />} />
//           <Route path="/contact" element={<Contactus />} />

//           <Route path="/login" element={<Login setUser={setUser} />} />
//           <Route path="/register" element={<Register />} />

//           {/* Symptom Form route */}
//           <Route
//             path="/symptomform"
//             element={
//               <SymptomForm
//                 user={user}
//                 diagnosisResult={diagnosisResult}
//                 setDiagnosisResult={setDiagnosisResult}
//               />
//             }
//           />

//           <Route path="*" element={<PageNotFound />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;



// import React, { useState } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import Aboutus from "./pages/Aboutus";
// import Contactus from "./pages/Contactus";
// import Homepage from "./pages/Homepage";
// import PageNotFound from "./pages/PageNotFound";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import SymptomForm from "./pages/SymptomForm";
// import "./App.css";
// import Navbar from "./components/Navbar";

// function App() {
//   const [user, setUser] = useState(null);

//   // New state for diagnosis result (or symptoms + result)
//   const [diagnosisResult, setDiagnosisResult] = useState(null);

//   return (
//     <Router>
//       <Navbar user={user} />

//       {/* Optionally: Show diagnosis results outside Routes to persist */}
//       {/* <DiagnosisResultDisplay result={diagnosisResult} /> */}

//       <Routes>
//         <Route path="/test" element={<div>Test route works!</div>} />

//         <Route path="/" element={<Homepage />} />
//         <Route path="/about" element={<Aboutus />} />
//         <Route path="/contact" element={<Contactus />} />

//         <Route path="/login" element={<Login setUser={setUser} />} />
//         <Route path="/register" element={<Register />} />

//         {/* Pass diagnosis state and setter down to SymptomForm */}
//         <Route
//           path="/symptomform"
//           element={
//             <SymptomForm
//               user={user}
//               diagnosisResult={diagnosisResult}
//               setDiagnosisResult={setDiagnosisResult}
//             />
//           }
//         />

//         <Route path="*" element={<PageNotFound />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;



// import React, { useState } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import Aboutus from "./pages/Aboutus";
// import Contactus from "./pages/Contactus";
// import Homepage from "./pages/Homepage";
// import PageNotFound from "./pages/PageNotFound";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import SymptomForm from "./pages/SymptomForm";
// import "./App.css";
// import Navbar from "./components/Navbar"; 

// function App() {
//   // 🧠 Step 1: Create a user state here (to remember who is logged in)
//   const [user, setUser] = useState(null);

//   return (
//     <Router>
//         <Navbar user={user} />
//       <Routes>
//         <Route path="/test" element={<div>Test route works!</div>} />

//         <Route path="/" element={<Homepage />} />
//         <Route path="/about" element={<Aboutus />} />
//         <Route path="/contact" element={<Contactus />} />

//         {/* 🧩 Step 2: Pass setUser to the Login component as a prop */}
//         <Route path="/login" element={<Login setUser={setUser} />} />

//         <Route path="/register" element={<Register />} />

//         {/* 🧠 Step 3: If your Page (SymptomForm) needs user info, pass it down too */}
//         {/* <Route path="/page" element={<Page user={user} />} /> */}
//         <Route path="/symptomform" element={<SymptomForm user={user} />} />

//         <Route path="*" element={<PageNotFound />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;



// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import Aboutus from "./pages/Aboutus";
// import Contactus from "./pages/Contactus";
// import Homepage from "./pages/Homepage";
// import PageNotFound from "./pages/PageNotFound";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import Page from "./pages/Page";
// import "./App.css";

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Homepage />} />
//         <Route path="/about" element={<Aboutus />} />
//         <Route path="/contact" element={<Contactus />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/page" element={<Page />} />
//         <Route path="*" element={<PageNotFound />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;


// import React from "react";
// import { useNavigate } from "react-router-dom";
// // import "./Homepage.css";

// const Homepage = () => {
//   const navigate = useNavigate();

//   const handleStartDiagnosis = () => {
//     navigate("/login");
//   };

//   return (
//     <div className="homepage">
//       {/* Header */}
//       <header className="header">
//         <div className="logo-area">
//           <img
//             src="https://via.placeholder.com/50"
//             alt="Logo"
//             className="logo"
//           />
//           <h1 className="site-name">Health Detector</h1>
//         </div>
//         <nav className="nav-links">
//           <a href="#about">About</a>
//           <a href="#faq">FAQ</a>
//           <a href="#contact">Contact</a>
//         </nav>
//       </header>

//       {/* Hero Section */}
//       <section className="hero">
//         <h2>Detect Health Issues Instantly</h2>
//         <p>Enter your symptoms and get AI-powered insights in seconds.</p>
//         <button className="cta-btn" onClick={handleStartDiagnosis}>
//           Start Diagnosis
//         </button>
//       </section>

//       {/* How It Works */}
//       <section id="about" className="how-it-works">
//         <h3>How It Works</h3>
//         <div className="steps">
//           <div className="step">
//             <h4>1. Enter Symptoms</h4>
//             <p>Describe your symptoms clearly in the input box.</p>
//           </div>
//           <div className="step">
//             <h4>2. AI Analysis</h4>
//             <p>Our system analyzes your inputs using trained algorithms.</p>
//           </div>
//           <div className="step">
//             <h4>3. Get Results</h4>
//             <p>Receive possible causes and health guidance instantly.</p>
//           </div>
//         </div>
//       </section>

//       {/* Privacy Section */}
//       <section className="privacy">
//         <h3>Your Privacy Matters</h3>
//         <p>
//           We never store your personal or medical data. Your information stays
//           secure and anonymous throughout the process.
//         </p>
//       </section>

//       {/* Footer */}
//       <footer className="footer">
//         <div className="footer-links">
//           <a href="#terms">Terms & Conditions</a>
//           <a href="#privacy">Privacy Policy</a>
//           <a href="#faq">FAQ</a>
//           <a href="#contact">Contact</a>
//         </div>
//         <p>© {new Date().getFullYear()} Health Detector. All rights reserved.</p>
//       </footer>
//     </div>
//   );
// };

// export default Homepage;

// // import React, { useState, useEffect } from 'react';
// // import {
// //   BrowserRouter as Router,
// //   Routes,
// //   Route,
// //   Link,
// //   Navigate,
// // } from "react-router-dom";

// // import Aboutus from './pages/Aboutus';
// // import Contactus from './pages/Contactus';
// // import Homepage from './pages/Homepage';
// // import PageNotFound from './pages/PageNotFound';
// // import Login from './pages/Login';
// // import Register from './pages/Register';
// // import Page from './pages/Page';
// // import './App.css';

// // const App = () => {
// //   const [user, setUser] = useState(null);

// //   // Load user from localStorage when app starts
// //   useEffect(() => {
// //     const storedUser = localStorage.getItem("user");
// //     if (storedUser) setUser(JSON.parse(storedUser));
// //   }, []);

// //   // Handle logout
// //   const handleLogout = () => {
// //     localStorage.removeItem("user");
// //     setUser(null);
// //   };

// //   return (
// //     <div>
// //       <Router>
// //         {/* HEADER / NAVBAR */}
// //         <nav className="navbar bg-light p-3">
// //           <ul className="nav-list d-flex align-items-center gap-4 mb-0">
// //             <li><strong>🩺 Health Detector</strong></li>
// //             <li><Link to="/">Home</Link></li>
// //             <li><Link to="/about">About us</Link></li>
// //             <li><Link to="/contact">Contact us</Link></li>

// //             {/* Show “Page” only when logged in */}
// //             {user && <li><Link to="/page">Page</Link></li>}

// //             <div className="ms-auto d-flex align-items-center gap-3">
// //               {!user ? (
// //                 <>
// //                   <li><Link to="/login">Login</Link></li>
// //                   <li><Link to="/register">Register</Link></li>
// //                 </>
// //               ) : (
// //                 <li className="d-flex align-items-center gap-2">
// //                   <div
// //                     className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center"
// //                     style={{ width: "35px", height: "35px", fontWeight: "bold" }}
// //                   >
// //                     {user.name ? user.name.charAt(0).toUpperCase() : "U"}
// //                   </div>
// //                   <span className="fw-bold">{user.name}</span>
// //                   <button
// //                     className="btn btn-outline-danger btn-sm"
// //                     onClick={handleLogout}
// //                   >
// //                     Logout
// //                   </button>
// //                 </li>
// //               )}
// //             </div>
// //           </ul>
// //         </nav>

// //         {/* ROUTES */}
// //         <Routes>
// //           <Route index element={<Homepage />} />
// //           <Route path="home" element={<Homepage />} />
// //           <Route path="about" element={<Aboutus />} />
// //           <Route path="contact" element={<Contactus />} />

// //           <Route path="login" element={<Login setUser={setUser} />} />
// //           <Route path="register" element={<Register />} />

// //           {/* PROTECTED ROUTE */}
// //           <Route
// //             path="page"
// //             element={user ? <Page /> : <Navigate to="/login" />}
// //           />

// //           <Route path="*" element={<PageNotFound />} />
// //         </Routes>

// //         {/* FOOTER */}
// //         <footer className="text-center mt-4 mb-3">
// //           <div>Copyright &copy; {new Date().getFullYear()}</div>
// //         </footer>
// //       </Router>
// //     </div>
// //   );
// // };

// // export default App;


// // import React, { useState, useEffect } from 'react';
// // import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom"; 
// // import Aboutus from './pages/Aboutus';
// // import Contactus from './pages/Contactus';
// // import Homepage from './pages/Homepage';
// // import PageNotFound from './pages/PageNotFound';
// // import Login from './pages/Login';
// // import Register from './pages/Register';
// // import Page from './pages/Page';
// // import './App.css';

// // const App = () => {
// //   const [user, setUser] = useState(null);

// //   // Load user from localStorage on page refresh
// //   useEffect(() => {
// //     const storedUser = localStorage.getItem("user");
// //     if (storedUser) setUser(JSON.parse(storedUser));
// //   }, []);

// //   const handleLogout = () => {
// //     localStorage.removeItem("user");
// //     setUser(null);
// //   };

// //   return (
// //     <div>
// //       <Router>
// //         {/* HEADER */}
// //         <nav className="navbar bg-light p-3">
// //           <ul className="nav-list d-flex align-items-center gap-4 mb-0">
// //             <li><strong>🩺 Health Detector</strong></li>
// //             <li><Link to="/">Home</Link></li>
// //             <li><Link to="/about">About us</Link></li>
// //             <li><Link to="/contact">Contact us</Link></li>
// //             <li><Link to="/page">Page</Link></li>

// //             <div className="ms-auto d-flex align-items-center gap-3">
// //               {!user ? (
// //                 <>
// //                   <li><Link to="/login">Login</Link></li>
// //                   <li><Link to="/register">Register</Link></li>
// //                 </>
// //               ) : (
// //                 <li className="d-flex align-items-center gap-2">
// //                   <div
// //                     className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center"
// //                     style={{ width: "35px", height: "35px", fontWeight: "bold" }}
// //                   >
// //                     {user.name ? user.name.charAt(0).toUpperCase() : "U"}
// //                   </div>
// //                   <span className="fw-bold">{user.name}</span>
// //                   <button
// //                     className="btn btn-outline-danger btn-sm"
// //                     onClick={handleLogout}
// //                   >
// //                     Logout
// //                   </button>
// //                 </li>
// //               )}
// //             </div>
// //           </ul>
// //         </nav>

// //         {/* ROUTES */}
// //         <Routes>
// //           <Route index element={<Homepage />} />
// //           <Route path="home" element={<Homepage />} />
// //           <Route path="about" element={<Aboutus />} />
// //           <Route path="contact" element={<Contactus />} /> 
// //           <Route path="login" element={<Login setUser={setUser} />} /> 
// //           <Route path="register" element={<Register />} /> 
// //           <Route path="page" element={<Page />} /> 
// //           <Route path="*" element={<PageNotFound />} />  
// //         </Routes>

// //         {/* FOOTER */}
// //         <footer className="text-center mt-4 mb-3">
// //           <div>Copyright &copy; {new Date().getFullYear()}</div>
// //         </footer>
// //       </Router>
// //     </div>
// //   );
// // };

// // export default App;


// // import React from 'react'
// // import { BrowserRouter as Router, Routes, Route, Link} from "react-router-dom"; 
// // import Aboutus from './pages/Aboutus';
// // import Contactus from './pages/Contactus';
// // import Homepage from './pages/Homepage';
// // import PageNotFound from './pages/PageNotFound';
// // import Login from './pages/Login';
// // import Register from './pages/Register';
// // import Page from './pages/Page';
// // import './App.css';

// // const App = () => {
// //   return (
// //     <div>
// //     <Router>
// //                 <nav>
// //             <ul>
// //                 <li>Image</li>
// //                 <li><Link to="/">Home</Link></li>
// //                 <li><Link to="/about"> About us</Link></li>
// //                 <li><Link to="/contact">Contact us</Link></li>
// //                  <li><Link to="/login">Login</Link></li>
// //                   <li><Link to="/register">Register</Link></li>
// //                   <li><Link to="/page">Page</Link></li>
// //             </ul>
// //         </nav>
// //       <Routes>
// //         {/* <Route index element={<>Homepage</>} /> */}
// //          <Route index element={<Homepage/>} />
// //           <Route path="home" element={<Homepage />} />
// //         <Route path="about" element={<Aboutus />} />
// //         <Route path="contact" element={<Contactus/>} /> 
// //         <Route path="*" element={<PageNotFound />} />  

// //         <Route path="login" element={<Login />} /> 
// //         <Route path="register" element={<Register />} /> 
// //         <Route path="page" element={<Page />} /> 
// //         {/* <Route path="home" element={<>Home</>} />
// //         <Route path="about" element={<>Aboutus page</>} />
// //         <Route path="contact" element={<>Contact us page.</>} /> */}
// //       </Routes>
// //        <br/>
// //     </Router>
// //     <footer>
// //      <div> Copyright &copy; {new Date().getFullYear()}</div>
// //      </footer>
// //     </div>
// //   )
// // }

// // export default App;