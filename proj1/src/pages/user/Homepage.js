import React from "react";
import "./Homepage.css";
import { Link } from "react-router-dom";
import Aboutus from "./Aboutus";
import Contactus from "./Contactus";

const Homepage = () => {
  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="hero">
        <h2>Detect Health Issues Instantly</h2>
        <p>Enter your symptoms and get AI-powered insights in seconds.</p>

        <Link to="/login" className="cta-btn">
          Start Diagnosis
        </Link>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <h3>How It Works</h3>
        <div className="steps">
          <div className="step">
            <h4>1. Enter Symptoms</h4>
            <p>Describe your symptoms clearly in the input box.</p>
          </div>
          <div className="step">
            <h4>2. AI Analysis</h4>
            <p>Our system analyzes your inputs using trained algorithms.</p>
          </div>
          <div className="step">
            <h4>3. Get Results</h4>
            <p>Receive possible causes and health guidance instantly.</p>
          </div>
        </div>
      </section>

      {/* Privacy Section */}
      <section className="privacy">
        <h3>Your Privacy Matters</h3>
        <p>
          We never store your personal or medical data. Your information stays
          secure and anonymous throughout the process.
        </p>
      </section>

      {/* Aboutus and Contactus inline sections */}
      <section id="about" className="about-section">
        <Aboutus />
      </section>

      <section id="contact" className="contact-section">
        <Contactus />
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
        <p>© {new Date().getFullYear()} Health Detector. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Homepage;

// import React from "react";
// import "./Homepage.css";
// import { Link } from "react-router-dom";
// import Aboutus from "./Aboutus";
// import Contactus from "./Contactus";

// const Homepage = () => {
//   return (
//     <div className="homepage">
//       {/* Header
//       <header className="header">
//         <div className="logo-area">
//           <img
//             src="https://via.placeholder.com/50"
//             alt="Logo"
//             className="logo"
//           />
//           <h1 className="site-name">Health Detector</h1>
//         </div>

//         {/* ✅ Navbar Links */}
//         {/* <nav className="nav-links">
//           {/* These links scroll to sections on the same page */}
//           {/* <a href="#about">About</a>
//           <a href="#contact">Contact</a> */}

//           {/* This link goes to login page (through router) */}
//           {/* <Link to="/login" className="login-link">
//             Login
//           </Link>
//         </nav>
//       </header>  */}

//       {/* Hero Section */}
//       <section className="hero">
//         <h2>Detect Health Issues Instantly</h2>
//         <p>Enter your symptoms and get AI-powered insights in seconds.</p>

//         <Link to="/login" className="cta-btn">
//           Start Diagnosis
//         </Link>
//       </section>

//       {/* How It Works */}
//       <section className="how-it-works">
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

//       {/* ✅ Aboutus and Contactus inline sections */}
//       <section id="about" className="about-section">
//         <Aboutus />
//       </section>

//       <section id="contact" className="contact-section">
//         <Contactus />
//       </section>

//       {/* Footer */}
//       <footer className="footer">
//         <div className="footer-links">
//           <a href="#about">About</a>
//           <a href="#contact">Contact</a>
//         </div>
//         <p>© {new Date().getFullYear()} Health Detector. All rights reserved.</p>
//       </footer>
//     </div>
//   );
// };

// export default Homepage;

// import React from "react";
// import "./Homepage.css";
// import { Link } from "react-router-dom";
// import Aboutus from "./Aboutus";
// import Contactus from "./Contactus";

// const Homepage = () => {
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
//       </header>

//       {/* Hero Section */}
//       <section className="hero">
//         <h2>Detect Health Issues Instantly</h2>
//         <p>Enter your symptoms and get AI-powered insights in seconds.</p>

//         <Link to="/login" className="cta-btn">
//           Start Diagnosis
//         </Link>
//       </section>

//       {/* How It Works */}
//       <section className="how-it-works">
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

//       {/* ✅ Aboutus component (inline) */}
//       <section id="about" className="about-section">
//         <Aboutus />
//       </section>

//       {/* ✅ Contactus component (inline) */}
//       <section id="contact" className="contact-section">
//         <Contactus />
//       </section>

//       {/* Footer */}
//       <footer className="footer">
//         <div className="footer-links">
//           <a href="#about">About</a>
//           <a href="#contact">Contact</a>
//         </div>
//         <p>© {new Date().getFullYear()} Health Detector. All rights reserved.</p>
//       </footer>
//     </div>
//   );
// };

// export default Homepage;




// // import React from "react";
// // import "./Homepage.css";
// // import { Link } from "react-router-dom";

// // const Homepage = () => {
// //   return (
// //     <div className="homepage">
// //       {/* Header */}
// //       <header className="header">
// //         <div className="logo-area">
// //           <img
// //             src="https://via.placeholder.com/50"
// //             alt="Logo"
// //             className="logo"
// //           />
// //           <h1 className="site-name">Health Detector</h1>
// //         </div>
// //         {/* <nav className="nav-links">
// //           <a href="#about">About</a>
// //           <a href="#faq">FAQ</a>
// //           <a href="#contact">Contact</a>
// //         </nav> */}
// //       </header>

// //       {/* Hero Section */}
// //       <section className="hero">
// //         <h2>Detect Health Issues Instantly</h2>
// //         <p>Enter your symptoms and get AI-powered insights in seconds.</p>
        
// //         {/* Just a normal link now */}
// //         {/* <a href="/login" className="cta-btn">
// //           Start Diagnosis
// //         </a> */}
// //         <Link to="/login" className="cta-btn">
// //            Start Diagnosis
// //         </Link>

// //       </section>

// //       {/* How It Works */}
// //       <section id="about" className="how-it-works">
// //         <h3>How It Works</h3>
// //         <div className="steps">
// //           <div className="step">
// //             <h4>1. Enter Symptoms</h4>
// //             <p>Describe your symptoms clearly in the input box.</p>
// //           </div>
// //           <div className="step">
// //             <h4>2. AI Analysis</h4>
// //             <p>Our system analyzes your inputs using trained algorithms.</p>
// //           </div>
// //           <div className="step">
// //             <h4>3. Get Results</h4>
// //             <p>Receive possible causes and health guidance instantly.</p>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Privacy Section */}
// //       <section className="privacy">
// //         <h3>Your Privacy Matters</h3>
// //         <p>
// //           We never store your personal or medical data. Your information stays
// //           secure and anonymous throughout the process.
// //         </p>
// //       </section>

// //       {/* Footer */}
// //       <footer className="footer">
// //         <div className="footer-links">
// //           <a href="#terms">Terms & Conditions</a>
// //           <a href="#privacy">Privacy Policy</a>
// //           <a href="#faq">FAQ</a>
// //           <a href="#contact">Contact</a>
// //         </div>
// //         <p>© {new Date().getFullYear()} Health Detector. All rights reserved.</p>
// //       </footer>
// //     </div>
// //   );
// // };

// // export default Homepage;



// // import React from "react";
// // import "./Homepage.css"; // You can rename App.css to Homepage.css for clarity

// // const Homepage = () => {
// //   return (
// //     <div className="homepage">
// //       {/* Header */}
// //       <header className="header">
// //         <div className="logo-area">
// //           <img
// //             src="https://via.placeholder.com/50"
// //             alt="Logo"
// //             className="logo"
// //           />
// //           <h1 className="site-name">Health Detector</h1>
// //         </div>
// //         <nav className="nav-links">
// //           <a href="#about">About</a>
// //           <a href="#faq">FAQ</a>
// //           <a href="#contact">Contact</a>
// //         </nav>
// //       </header>

// //       {/* Hero Section */}
// //       <section className="hero">
// //         <h2>Detect Health Issues Instantly</h2>
// //         <p>Enter your symptoms and get AI-powered insights in seconds.</p>
// //         <button className="cta-btn">Start Diagnosis</button>
// //       </section>

// //       {/* How It Works */}
// //       <section id="about" className="how-it-works">
// //         <h3>How It Works</h3>
// //         <div className="steps">
// //           <div className="step">
// //             <h4>1. Enter Symptoms</h4>
// //             <p>Describe your symptoms clearly in the input box.</p>
// //           </div>
// //           <div className="step">
// //             <h4>2. AI Analysis</h4>
// //             <p>Our system analyzes your inputs using trained algorithms.</p>
// //           </div>
// //           <div className="step">
// //             <h4>3. Get Results</h4>
// //             <p>Receive possible causes and health guidance instantly.</p>
// //           </div>
// //         </div>
// //       </section>

// //       {/* Privacy Section */}
// //       <section className="privacy">
// //         <h3>Your Privacy Matters</h3>
// //         <p>
// //           We never store your personal or medical data. Your information stays
// //           secure and anonymous throughout the process.
// //         </p>
// //       </section>

// //       {/* Footer */}
// //       <footer className="footer">
// //         <div className="footer-links">
// //           <a href="#terms">Terms & Conditions</a>
// //           <a href="#privacy">Privacy Policy</a>
// //           <a href="#faq">FAQ</a>
// //           <a href="#contact">Contact</a>
// //         </div>
// //         <p>© {new Date().getFullYear()} Health Detector. All rights reserved.</p>
// //       </footer>
// //     </div>
// //   );
// // };

// // export default Homepage;



// // // import React from "react";
// // // import "./Homepage.css"; // You can rename App.css to Homepage.css for clarity

// // // const Homepage = () => {
// // //   return (
// // //     <div className="homepage">
// // //       {/* Header */}
// // //       <header className="header">
// // //         <div className="logo-area">
// // //           <img
// // //             src="https://via.placeholder.com/50"
// // //             alt="Logo"
// // //             className="logo"
// // //           />
// // //           <h1 className="site-name">Health Detector</h1>
// // //         </div>
// // //         <nav className="nav-links">
// // //           <a href="#about">About</a>
// // //           <a href="#faq">FAQ</a>
// // //           <a href="#contact">Contact</a>
// // //         </nav>
// // //       </header>

// // //       {/* Hero Section */}
// // //       <section className="hero">
// // //         <h2>Detect Health Issues Instantly</h2>
// // //         <p>Enter your symptoms and get AI-powered insights in seconds.</p>
// // //         <button className="cta-btn">Start Diagnosis</button>
// // //       </section>

// // //       {/* How It Works */}
// // //       <section id="about" className="how-it-works">
// // //         <h3>How It Works</h3>
// // //         <div className="steps">
// // //           <div className="step">
// // //             <h4>1. Enter Symptoms</h4>
// // //             <p>Describe your symptoms clearly in the input box.</p>
// // //           </div>
// // //           <div className="step">
// // //             <h4>2. AI Analysis</h4>
// // //             <p>Our system analyzes your inputs using trained algorithms.</p>
// // //           </div>
// // //           <div className="step">
// // //             <h4>3. Get Results</h4>
// // //             <p>Receive possible causes and health guidance instantly.</p>
// // //           </div>
// // //         </div>
// // //       </section>

// // //       {/* Privacy Section */}
// // //       <section className="privacy">
// // //         <h3>Your Privacy Matters</h3>
// // //         <p>
// // //           We never store your personal or medical data. Your information stays
// // //           secure and anonymous throughout the process.
// // //         </p>
// // //       </section>

// // //       {/* Footer */}
// // //       <footer className="footer">
// // //         <div className="footer-links">
// // //           <a href="#terms">Terms & Conditions</a>
// // //           <a href="#privacy">Privacy Policy</a>
// // //           <a href="#faq">FAQ</a>
// // //           <a href="#contact">Contact</a>
// // //         </div>
// // //         <p>© {new Date().getFullYear()} Health Detector. All rights reserved.</p>
// // //       </footer>
// // //     </div>
// // //   );
// // // };

// // // export default Homepage;


// // // // import React from 'react'
// // // // import 'bootstrap/dist/css/bootstrap.min.css';

// // // // const Homepage = () => {
// // // //   return (
// // // //     <div>Homepage Screen..
// // // //           <br/>
// // // //             <br/>
// // // //         <input type="text" placeholder="Enter the symptoms" />
        

// // // //          <div className="mb-3">
// // // //             <label htmlFor="symptom" className="form-label">Enter Symptom</label>
// // // //             <input type="symptom" className="form-control" id="email" placeholder="Enter your symptom" />
// // // //           </div>
// // // //            <br/>
// // // //             <br/>
// // // //         <button>Submit
         
// // // //         </button>
        
// // // //     </div>
// // // //   )
// // // // }

// // // // export default Homepage;
// // // // import React from 'react';

// // // // const Homepage = () => {
// // // //   return (
// // // //     <div>
// // // //       Homepage Screen..
// // // //       {/* <br/>
// // // //           <br/>
// // // //           <input type="text"/>
// // // //           <br/>
// // // //           <br/>
// // // //           <button>Submit
// // // //           </button> */}
// // // //       <div className="mb-3">
// // // //         <label htmlFor="formGroupExampleInput" className="form-label">Example label</label>
// // // //         <input
// // // //           type="text"
// // // //           className="form-control"
// // // //           id="formGroupExampleInput"
// // // //           placeholder="Example input placeholder"
// // // //         />
// // // //       </div>
// // // //       <div className="mb-3">
// // // //         <label htmlFor="formGroupExampleInput2" className="form-label">Another label</label>
// // // //         <input
// // // //           type="text"
// // // //           className="form-control"
// // // //           id="formGroupExampleInput2"
// // // //           placeholder="Another input placeholder"
// // // //         />
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default Homepage;
