// src/components/Navbar.js
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "../App.css";

const Navbar = ({ user, setUser }) => {
  const [isOpen, setIsOpen] = useState(false); // mobile menu toggle

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setIsOpen(false); // close menu on logout
  };

  // Close menu when clicking a link
  const handleLinkClick = () => setIsOpen(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <NavLink className="nav-logo" to="/" onClick={handleLinkClick}>
          HealthApp
        </NavLink>

        {/* Hamburger toggle button for mobile */}
        <button
          className="nav-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
        >
          &#9776;
        </button>

        <ul className={`nav-links ${isOpen ? "active" : ""}`}>
          <li>
            <NavLink to="/" end onClick={handleLinkClick}>Home</NavLink>
          </li>
          <li>
            <NavLink to="/about" onClick={handleLinkClick}>About</NavLink>
          </li>
          <li>
            <NavLink to="/contact" onClick={handleLinkClick}>Contact</NavLink>
          </li>

          {user ? (
            <>
              {user.role === "admin" ? (
                <>
                  <li>
                    <NavLink to="/admin/dashboard" onClick={handleLinkClick}>Dashboard</NavLink>
                  </li>
                  <li>
                    <NavLink to="/admin/messages" onClick={handleLinkClick}>Messages</NavLink>
                  </li>
                  <li>
                    <NavLink to="/admin/users" onClick={handleLinkClick}>Users</NavLink>
                  </li>
                </>
              ) : (
                <li>
                  <NavLink to="/symptomform" onClick={handleLinkClick}>Diagnosis</NavLink>
                </li>
              )}

              {/* User/Admin profile link */}
              <li className="nav-greeting">
                Hi,{" "}
                <NavLink
                  to={
                    user.role === "admin"
                      ? `/admin/user-profile/${user.name}`
                      : `/user-profile/${user.name}`
                  }
                  className="nav-user-link"
                  onClick={handleLinkClick}
                >
                  {user.name}
                </NavLink>
              </li>

              <li>
                <NavLink className="nav-btn" onClick={handleLogout} to="/">
                  Logout
                </NavLink>
              </li>
            </>
          ) : (
            <li>
              <NavLink className="nav-btn" to="/login" onClick={handleLinkClick}>
                Login
              </NavLink>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;


// // src/components/Navbar.js
// import React from "react";
// import { NavLink } from "react-router-dom";
// import "../App.css";

// const Navbar = ({ user, setUser }) => {
//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     setUser(null);
//   };

//   return (
//     <nav className="navbar">
//       <div className="nav-container">
//         <NavLink className="nav-logo" to="/">HealthApp</NavLink>

//         <ul className="nav-links">
//           <li><NavLink to="/" end>Home</NavLink></li>
//           <li><NavLink to="/about">About</NavLink></li>
//           <li><NavLink to="/contact">Contact</NavLink></li>

//           {user ? (
//             <>
//               {user.role === "admin" ? (
//                 <>
//                   <li><NavLink to="/admin/dashboard">Dashboard</NavLink></li>
//                   <li><NavLink to="/admin/messages">Messages</NavLink></li>
//                   <li><NavLink to="/admin/users">Users</NavLink></li>
//                 </>
//               ) : (
//                 <li><NavLink to="/symptomform">Diagnosis</NavLink></li>
//               )}

//               {/* User/Admin profile link */}
//               <li className="nav-greeting">
//                 Hi,{" "}
//                 <NavLink
//                   to={
//                     user.role === "admin"
//                       ? `/admin/user-profile/${user.name}`
//                       : `/user-profile/${user.name}`
//                   }
//                   className="nav-user-link"
//                 >
//                   {user.name}
//                 </NavLink>
//               </li>

//               <li>
//                 <NavLink className="nav-btn" onClick={handleLogout} to="/">Logout</NavLink>
//               </li>
//             </>
//           ) : (
//             <li>
//               <NavLink className="nav-btn" to="/login">Login</NavLink>
//             </li>
//           )}
//         </ul>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


// import React from "react";
// import { NavLink } from "react-router-dom";
// import "../App.css";

// const Navbar = ({ user, setUser }) => {
//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     setUser(null);
//   };

//   return (
//     <nav className="navbar">
//       <div className="nav-container">
//         <NavLink className="nav-logo" to="/">HealthApp</NavLink>

//         <ul className="nav-links">
//           <li><NavLink to="/" end>Home</NavLink></li>
//           <li><NavLink to="/about">About</NavLink></li>
//           <li><NavLink to="/contact">Contact</NavLink></li>

//           {user ? (
//             <>
//               {user.role === "admin" ? (
//                 <>
//                   <li><NavLink to="/admin/dashboard">Dashboard</NavLink></li>
//                   <li><NavLink to="/admin/messages">Messages</NavLink></li>
//                   <li><NavLink to="/admin/users">Users</NavLink></li>
//                 </>
//               ) : (
//                 <li><NavLink to="/symptomform">Diagnosis</NavLink></li>
//               )}

//               {/* Greeting clickable */}
//               <li className="nav-greeting">
//                 Hi,{" "}
//                 <NavLink
//                   to={user.role === "admin" ? `/admin/user-report/${user.name}` : `/user-report/${user.name}`}
//                   className="nav-user-link"
//                 >
//                   {user.name}
//                 </NavLink>
//               </li>

//               <li>
//                 <NavLink className="nav-btn" onClick={handleLogout} to="/">Logout</NavLink>
//               </li>
//             </>
//           ) : (
//             <li>
//               <NavLink className="nav-btn" to="/login">Login</NavLink>
//             </li>
//           )}
//         </ul>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


// import React from "react";
// import { NavLink } from "react-router-dom";
// import "../App.css";

// const Navbar = ({ user, setUser }) => {
//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     setUser(null);
//   };

//   return (
//     <nav className="navbar">
//       <div className="nav-container">
//         <NavLink className="nav-logo" to="/">HealthApp</NavLink>

//         <ul className="nav-links">
//           <li><NavLink to="/" end>Home</NavLink></li>
//           <li><NavLink to="/about">About</NavLink></li>
//           <li><NavLink to="/contact">Contact</NavLink></li>

//           {/* Show user-specific links */}
//           {user ? (
//             <>
//               {user.role === "admin" ? (
//                 <>
//                   <li><NavLink to="/admin/dashboard">Dashboard</NavLink></li>
//                   <li><NavLink to="/admin/messages">Messages</NavLink></li>
//                   <li><NavLink to="/admin/users">Users</NavLink></li>
//                 </>
//               ) : (
//                 <li><NavLink to="/symptomform">Diagnosis</NavLink></li>
//               )}
//               {/* <li className="nav-greeting">Hi, {user.name}</li> */}
//               <li className="nav-greeting">
//   Hi, <NavLink to={`/user-report/${user.name}`} className="nav-user-link">{user.name}</NavLink>
// </li>
//               <li>
//                 <NavLink className="nav-btn" onClick={handleLogout} to="/">Logout</NavLink>
//               </li>
//             </>
//           ) : (
//             <li>
//               <NavLink className="nav-btn" to="/login">Login</NavLink>
//             </li>
//           )}
//         </ul>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


// import React from "react";
// import { NavLink } from "react-router-dom";
// import '../App.css';

// const Navbar = ({ user, setUser }) => {
//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     setUser(null);
//   };

//   return (
//     <nav className="navbar">
//       <div className="nav-container">
//         <NavLink className="nav-logo" to="/">HealthApp</NavLink>

//         <ul className="nav-links">
//           <li><NavLink to="/" end>Home</NavLink></li>
//           <li><NavLink to="/about">About</NavLink></li>
//           <li><NavLink to="/contact">Contact</NavLink></li>

//           {/* Show user-specific links */}
//           {user && user.role ? (
//             <>
//               {user.role === "admin" ? (
//                 <>
//                   <li><NavLink to="/admin/dashboard">Dashboard</NavLink></li>
//                   <li><NavLink to="/admin/messages">Messages</NavLink></li>
//                   <li><NavLink to="/admin/users">Users</NavLink></li>
//                 </>
//               ) : (
//                 <li><NavLink to="/symptomform">Diagnosis</NavLink></li>
//               )}
//               <li className="nav-greeting">Hi, {user.name}</li>
//               <li>
//                 <NavLink className="nav-btn" onClick={handleLogout} to="/">Logout</NavLink>
//               </li>
//             </>
//           ) : (
//             <li>
//               <NavLink className="nav-btn" to="/login">Login</NavLink>
//             </li>
//           )}
//         </ul>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;



// // src/components/Navbar.js
// import React from "react";
// import { NavLink } from "react-router-dom";
// import '../App.css';


// const Navbar = ({ user, setUser }) => {
//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     setUser(null);
//   };

//   return (
//     <nav className="navbar">
//       <div className="nav-container">
//         <NavLink className="nav-logo" to="/">HealthApp</NavLink>

//         <ul className="nav-links">
//           <li><NavLink to="/" end>Home</NavLink></li>
//           <li><NavLink to="/about">About</NavLink></li>
//           <li><NavLink to="/contact">Contact</NavLink></li>

//           {user && user.role ? (
//             <>
//               {user.role === "admin" ? (
//                 <>
//                   <li><NavLink to="/admin/dashboard">Dashboard</NavLink></li>
//                   <li><NavLink to="/admin/messages">Messages</NavLink></li>
//                   <li><NavLink to="/admin/users">Users</NavLink></li>
//                 </>
//               ) : (
//                 <li><NavLink to="/symptomform">Diagnosis</NavLink></li>
//               )}
//               <li className="nav-greeting">Hi, {user.name}</li>
//               <li>
//                 <button className="nav-btn" onClick={handleLogout}>Logout</button>
//               </li>
//             </>
//           ) : (
//             <li>
//               <NavLink className="nav-btn" to="/login">Login</NavLink>
//             </li>
//           )}
//         </ul>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

// import React from "react";
// import { NavLink } from "react-router-dom";
// import '../App.css';
// // import './Navbar.css';

// const Navbar = ({ user, setUser }) => {
//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     setUser(null);
//   };

//   return (
//     <nav className="navbar">
//       <div className="nav-container">
//         <NavLink className="nav-logo" to="/">HealthApp</NavLink>

//         <ul className="nav-links">
//           <li><NavLink to="/" end>Home</NavLink></li>
//           <li><NavLink to="/about">About</NavLink></li>
//           <li><NavLink to="/contact">Contact</NavLink></li>

//           {user && user.email ? (
//             <>
//               {user.role === "admin" ? (
//                 <>
//                   <li><NavLink to="/admin/dashboard">Dashboard</NavLink></li>
//                   <li><NavLink to="/admin/messages">Messages</NavLink></li>
//                   <li><NavLink to="/admin/users">Users</NavLink></li>
//                 </>
//               ) : (
//                 <li><NavLink to="/symptomform">Diagnosis</NavLink></li>
//               )}
//               <li className="nav-greeting">Hi, {user.name}</li>
//               <li>
//                 <button className="nav-btn" onClick={handleLogout}>Logout</button>
//               </li>
//             </>
//           ) : (
//             <li>
//               <NavLink className="nav-btn" to="/login">Login</NavLink>
//             </li>
//           )}
//         </ul>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;



// import React from "react";
// import { NavLink } from "react-router-dom";
// import '../App.css';
// // import './Navbar.css';

// const Navbar = ({ user, setUser }) => {

//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     setUser(null);
//   };

//   return (
//     <nav className="navbar">
//       <div className="nav-container">
//         <NavLink className="nav-logo" to="/">HealthApp</NavLink>

//         <ul className="nav-links">
//           <li><NavLink to="/" end>Home</NavLink></li>
//           <li><NavLink to="/about">About</NavLink></li>
//           <li><NavLink to="/contact">Contact</NavLink></li>

//           {/* Diagnosis link only visible when logged in */}
//           {user && user.name && (
//             <li><NavLink to="/symptomform">Diagnosis</NavLink></li>
//           )}

//           {/* User greeting + Logout */}
//           {user && user.name ? (
//             <>
//               <li className="nav-greeting">Hi, {user.name}</li>
//               <li>
//                 <button className="nav-btn" onClick={handleLogout}>Logout</button>
//               </li>
//             </>
//           ) : (
//             <li>
//               <NavLink className="nav-btn" to="/login">Login</NavLink>
//             </li>
//           )}
//         </ul>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;
 
// import React from "react";
// import { NavLink } from "react-router-dom";
// import '../App.css';

// const Navbar = ({ user, setUser }) => {

//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     setUser(null);
//   };

//   return (
//     <nav className="navbar">
//       <div className="nav-container">
//         <NavLink className="nav-logo" to="/">HealthApp</NavLink>

//         <ul className="nav-links">
//           <li><NavLink to="/" end>Home</NavLink></li>
//           <li><NavLink to="/about">About</NavLink></li>
//           <li><NavLink to="/contact">Contact</NavLink></li>

//           {/* Diagnosis link only visible when logged in */}
//           {user && user.name && (
//             <li><NavLink to="/symptomform">Diagnosis</NavLink></li>
//           )}

//           {/* Login / Logout button */}
//           {user && user.name ? (
//             <li>
//               <button 
//                 className="nav-btn"
//                 onClick={handleLogout}
//               >
//                 Logout
//               </button>
//             </li>
//           ) : (
//             <li>
//               <NavLink className="nav-btn" to="/login">Login</NavLink>
//             </li>
//           )}
//         </ul>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


// import React from "react";
// import { NavLink } from "react-router-dom";
// import { FaUserCircle, FaSignInAlt, FaSignOutAlt } from "react-icons/fa";
// import '../App.css';

// const Navbar = ({ user, setUser }) => {

//   const handleLogout = () => {
//     localStorage.removeItem("user");
//     setUser(null);
//   };

//   return (
//     <nav className="navbar">
//       <div className="nav-container">
//         <NavLink className="nav-logo" to="/">HealthApp</NavLink>

//         <ul className="nav-links">
//           <li><NavLink to="/" end>Home</NavLink></li>
//           <li><NavLink to="/about">About</NavLink></li>
//           <li><NavLink to="/contact">Contact</NavLink></li>

//           {user && user.name && (
//             <li><NavLink to="/symptomform">Diagnosis</NavLink></li>
//           )}

//           {user && user.name ? (
//             <>
//               <li className="nav-user">
//                 <FaUserCircle className="nav-icon" />
//                 <span>Hi, {user.name}</span>
//               </li>
//               <li className="nav-user">
//                 <FaSignOutAlt className="nav-icon" />
//                 <button className="logout-btn" onClick={handleLogout}>Logout</button>
//               </li>
//             </>
//           ) : (
//             <li className="nav-user">
//               <FaSignInAlt className="nav-icon" />
//               <NavLink to="/login">Login</NavLink>
//             </li>
//           )}
//         </ul>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


// import React from "react";
// import { NavLink } from "react-router-dom";
// import { FaUserCircle, FaSignInAlt } from "react-icons/fa";
// import '../App.css';  // import your styles

// const Navbar = ({ user }) => {
//   return (
//     <nav className="navbar">
//       <div className="nav-container">
//         <NavLink className="nav-logo" to="/">HealthApp </NavLink>

//         <ul className="nav-links">
//           <li><NavLink to="/" end>Home</NavLink></li>
//           <li><NavLink to="/about">About</NavLink></li>
//           <li><NavLink to="/contact">Contact</NavLink></li>
//           <li><NavLink to="/symptomform">Diagnosis</NavLink></li>

//           {user ? (
//             <li className="nav-user">
//               <FaUserCircle className="nav-icon" />
//               <span>Hi, {user.name}</span>
//             </li>
//           ) : (
//             <li className="nav-user">
//               <FaSignInAlt className="nav-icon" />
//               <NavLink to="/login">Login</NavLink>
//             </li>
//           )}
//         </ul>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


// import React from "react";
// import { NavLink } from "react-router-dom";  // use NavLink instead of Link
// // rest of import...

// const Navbar = ({ user }) => {
//   return (
//     <nav className="navbar">
//       <div className="nav-container">
//         <NavLink className="nav-logo" to="/">HealthApp</NavLink>

//         <ul className="nav-links">
//           <li><NavLink to="/" end>Home</NavLink></li>
//           <li><NavLink to="/about">About</NavLink></li>
//           <li><NavLink to="/contact">Contact</NavLink></li>
//           <li><NavLink to="/symptomform">Diagnosis</NavLink></li>

//           { user ? (
//             <li className="nav-user">
//               {/* user icon & greeting */}
//             </li>
//           ) : (
//             <li className="nav-user">
//               {/* login icon/link */}
//             </li>
//           ) }
//         </ul>
//       </div>
//     </nav>
//   );
// };
// export default Navbar;



// import React from "react";
// import { Link } from "react-router-dom";
// import { FaUserCircle, FaSignInAlt } from "react-icons/fa";
// // import "./App.css"; // make sure App.css is imported globally;
// import '../App.css';

// const Navbar = ({ user }) => {
//   return (
//     <nav className="navbar">
//       <div className="nav-container">
//         <Link className="nav-logo" to="/">HealthApp</Link>

//         <ul className="nav-links">
//           <li><Link to="/">Home</Link></li>
//           <li><Link to="/about">About</Link></li>
//           <li><Link to="/contact">Contact</Link></li>
//           <li><Link to="/symptomform">Diagnosis</Link></li>

//           {user ? (
//             <li className="nav-user">
//               <FaUserCircle className="nav-icon" />
//               <span>Hi, {user.name}</span>
//             </li>
//           ) : (
//             <li className="nav-user">
//               <FaSignInAlt className="nav-icon" />
//               <Link to="/login">Login</Link>
//             </li>
//           )}
//         </ul>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;



// import React from "react";
// import { Link } from "react-router-dom";
// import { FaUserCircle, FaSignInAlt } from "react-icons/fa";

// const Navbar = ({ user }) => {
//   return (
//     <nav className="navbar navbar-expand-lg navbar-light bg-light mb-4">
//       <div className="container">
//         <Link className="navbar-brand" to="/">HealthApp</Link>
//         <div className="collapse navbar-collapse">
//           <ul className="navbar-nav me-auto mb-2 mb-lg-0">
//             <li className="nav-item">
//               <Link className="nav-link" to="/">Home</Link>
//             </li>
//             <li className="nav-item">
//               <Link className="nav-link" to="/about">About</Link>
//             </li>
//             <li className="nav-item">
//               <Link className="nav-link" to="/contact">Contact</Link>
//             </li>
//             <li className="nav-item">
//               <Link className="nav-link" to="/symptomform">Diagnosis</Link>
//             </li>
//             {user ? (
//               <li className="nav-item d-flex align-items-center">
//                 <FaUserCircle style={{ marginRight: "6px" }} size={20} />
//                 <span className="nav-link" style={{ padding: 0 }}>Hi, {user.name}</span>
//               </li>
//             ) : (
//               <li className="nav-item d-flex align-items-center">
//                 <FaSignInAlt style={{ marginRight: "6px" }} size={20} />
//                 <Link className="nav-link" to="/login" style={{ paddingLeft: 0 }}>
//                   Login
//                 </Link>
//               </li>
//             )}
//           </ul>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;



// // // src/components/Navbar.js
// // import React from "react";
// // import { Link } from "react-router-dom";

// // const Navbar = ({ user }) => {
// //   return (
// //     <nav className="navbar navbar-expand-lg navbar-light bg-light mb-4">
// //       <div className="container">
// //         <Link className="navbar-brand" to="/">HealthApp</Link>
// //         <div className="collapse navbar-collapse">
// //           <ul className="navbar-nav me-auto mb-2 mb-lg-0">
// //             <li className="nav-item">
// //               <Link className="nav-link" to="/">Home</Link>
// //             </li>
// //             <li className="nav-item">
// //               <Link className="nav-link" to="/about">About</Link>
// //             </li>
// //             <li className="nav-item">
// //               <Link className="nav-link" to="/contact">Contact</Link>
// //             </li>
// //              <li className="nav-item">
// //               <Link className="nav-link" to="/symptomform">Diagnosis</Link>
// //             </li>
// //             {user ? (
// //               <li className="nav-item">
// //                 <span className="nav-link">Hi, {user.name}</span>
// //               </li>
// //             ) : (
// //               <li className="nav-item">
// //                 <Link className="nav-link" to="/login">Login</Link>
// //               </li>
// //             )}
// //           </ul>
// //         </div>
// //       </div>
// //     </nav>
// //   );
// // };

// // export default Navbar;
