// // // import React, { useEffect, useState } from 'react';

// // // const SymptomForm = () => {
// // //   const [symptoms, setSymptoms] = useState([]);
// // //   const [selectedSymptoms, setSelectedSymptoms] = useState([]);
// // //   const [prediction, setPrediction] = useState('');

// // //   // Fetch symptom list from Flask when component loads
// // //   useEffect(() => {
// // //     fetch('http://localhost:5000/symptoms')
// // //       .then(res => res.json())
// // //       .then(data => setSymptoms(data))
// // //       .catch(err => console.error('Error fetching symptoms:', err));
// // //   }, []);

// // //   const handleCheckboxChange = (e) => {
// // //     const { value, checked } = e.target;
// // //     if (checked) {
// // //       setSelectedSymptoms([...selectedSymptoms, value]);
// // //     } else {
// // //       setSelectedSymptoms(selectedSymptoms.filter(symptom => symptom !== value));
// // //     }
// // //   };

// // //   const handleSubmit = (e) => {
// // //     e.preventDefault();

// // //     fetch('http://localhost:5000/predict', {
// // //       method: 'POST',
// // //       headers: { 'Content-Type': 'application/json' },
// // //       body: JSON.stringify({ symptoms: selectedSymptoms })
// // //     })
// // //       .then(res => res.json())
// // //       .then(data => setPrediction(data.result))
// // //       .catch(err => console.error('Prediction error:', err));
// // //   };

// // //   return (
// // //     <div className="container mt-4">
// // //       <h2>Select Your Symptoms</h2>
// // //       <form onSubmit={handleSubmit}>
// // //         {symptoms.map((symptom, index) => (
// // //           <div className="form-check" key={index}>
// // //             <input
// // //               type="checkbox"
// // //               className="form-check-input"
// // //               id={`symptom-${index}`}
// // //               value={symptom}
// // //               onChange={handleCheckboxChange}
// // //             />
// // //             <label htmlFor={`symptom-${index}`} className="form-check-label">
// // //               {symptom}
// // //             </label>
// // //           </div>
// // //         ))}
// // //         <button type="submit" className="btn btn-primary mt-3">Submit</button>
// // //       </form>

// // //       {prediction && (
// // //         <div className="alert alert-success mt-4">
// // //           <strong>Prediction:</strong> {prediction}
// // //         </div>
// // //       )}
// // //     </div>
// // //   );
// // // };

// // // export default SymptomForm;


// // import React, { useEffect, useState } from 'react';

// // const SymptomForm = () => {
// //   const [symptoms, setSymptoms] = useState([]);
// //   const [selectedSymptoms, setSelectedSymptoms] = useState([]);
// //   const [prediction, setPrediction] = useState('');

// //   // Fetch symptom list from Flask when component loads
// //   useEffect(() => {
// //     fetch('http://localhost:5000/symptoms')
// //       .then(res => res.json())
// //       .then(data => setSymptoms(data))
// //       .catch(err => console.error('Error fetching symptoms:', err));
// //   }, []);

// //   const handleCheckboxChange = (e) => {
// //     const { value, checked } = e.target;
// //     if (checked) {
// //       setSelectedSymptoms([...selectedSymptoms, value]);
// //     } else {
// //       setSelectedSymptoms(selectedSymptoms.filter(symptom => symptom !== value));
// //     }
// //   };

// //   const handleSubmit = (e) => {
// //     e.preventDefault();

// //     fetch('http://localhost:5000/predict', {
// //       method: 'POST',
// //       headers: { 'Content-Type': 'application/json' },
// //       body: JSON.stringify({ symptoms: selectedSymptoms })
// //     })
// //       .then(res => res.json())
// //       .then(data => setPrediction(data.prediction)) // changed 'data.result' → 'data.prediction'
// //       .catch(err => console.error('Prediction error:', err));
// //   };

// //   return (
// //     <div className="container mt-4">
// //       <h2>Select Your Symptoms</h2>
// //       <form onSubmit={handleSubmit}>
// //         {symptoms.map((symptom, index) => (
// //           <div className="form-check" key={index}>
// //             <input
// //               type="checkbox"
// //               className="form-check-input"
// //               id={`symptom-${index}`}
// //               value={symptom}
// //               onChange={handleCheckboxChange}
// //             />
// //             <label htmlFor={`symptom-${index}`} className="form-check-label">
// //               {symptom}
// //             </label>
// //           </div>
// //         ))}
// //         <button type="submit" className="btn btn-primary mt-3">Submit</button>
// //       </form>

// //       {prediction && (
// //         <div className="alert alert-success mt-4">
// //           <strong>Prediction:</strong> {prediction}
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default SymptomForm;




// import React, { useEffect, useState } from 'react';

// const SymptomForm = () => {
//   const [symptoms, setSymptoms] = useState([]);
//   const [selectedSymptoms, setSelectedSymptoms] = useState([]);
//   const [prediction, setPrediction] = useState('');

//   // Fetch symptom list from Flask when component loads
//   useEffect(() => {
//     fetch('http://localhost:5000/symptoms')
//       .then(res => res.json())
//       .then(data => setSymptoms(data))
//       .catch(err => console.error('Error fetching symptoms:', err));
//   }, []);

//   // Handle form submission
//   const handleSubmit = (e) => {
//     e.preventDefault();

//     fetch('http://localhost:5000/predict', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ symptoms: selectedSymptoms })
//     })
//       .then(res => res.json())
//       .then(data => setPrediction(data.prediction)) // Flask returns {prediction: "..."}
//       .catch(err => console.error('Prediction error:', err));
//   };

//   // Handle dropdown selection (multiple)
//   const handleSelectChange = (e) => {
//     const selected = Array.from(e.target.selectedOptions, (option) => option.value);
//     setSelectedSymptoms(selected);
//   };

//   return (
//     <div className="container mt-4">
//       <h2>Select Your Symptoms</h2>

//       <form onSubmit={handleSubmit}>
//         <label htmlFor="symptomSelect" className="form-label">
//           Choose one or more symptoms:
//         </label>

//         <select
//           id="symptomSelect"
//           className="form-select"
//           multiple
//           value={selectedSymptoms}
//           onChange={handleSelectChange}
//         >
//           {symptoms.map((symptom, index) => (
//             <option key={index} value={symptom}>
//               {symptom}
//             </option>
//           ))}
//         </select>

//         <button type="submit" className="btn btn-primary mt-3">
//           Submit
//         </button>
//       </form>

//       {prediction && (
//         <div className="alert alert-success mt-4">
//           <strong>Prediction:</strong> {prediction}
//         </div>
//       )}
//     </div>
//   );
// };

// export default SymptomForm;


// import React, { useEffect, useState } from 'react';
// import Select from 'react-select';

// const SymptomForm = () => {
//   const [symptoms, setSymptoms] = useState([]);
//   const [selectedSymptoms, setSelectedSymptoms] = useState([]);
//   const [prediction, setPrediction] = useState('');

//   // Fetch symptom list from Flask when component loads
//   useEffect(() => {
//     fetch('http://localhost:5000/symptoms')
//       .then(res => res.json())
//       .then(data => {
//         // Convert symptoms list to react-select format
//         const formatted = data.map(symptom => ({
//           value: symptom,
//           label: symptom.replace(/_/g, ' ') // show nice readable names
//         }));
//         setSymptoms(formatted);
//       })
//       .catch(err => console.error('Error fetching symptoms:', err));
//   }, []);

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const symptomValues = selectedSymptoms.map(s => s.value);

//     fetch('http://localhost:5000/predict', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ symptoms: symptomValues })
//     })
//       .then(res => res.json())
//       .then(data => setPrediction(data.prediction))
//       .catch(err => console.error('Prediction error:', err));
//   };

//   return (
//     <div className="container mt-4" style={{ maxWidth: '700px' }}>
//       <h2 className="mb-3">🩺 Health Issue Detector</h2>
//       <p>Select the symptoms you are experiencing and click <strong>Predict</strong> to see the likely disease.</p>

//       <form onSubmit={handleSubmit}>
//         <label className="form-label fw-bold mb-2">Select Symptoms</label>
//         <Select
//           options={symptoms}
//           value={selectedSymptoms}
//           onChange={setSelectedSymptoms}
//           isMulti
//           isSearchable
//           placeholder="Search or select symptoms..."
//           closeMenuOnSelect={false}
//           styles={{
//             control: (base) => ({
//               ...base,
//               borderColor: '#0d6efd',
//               boxShadow: 'none',
//               '&:hover': { borderColor: '#0d6efd' },
//             }),
//             multiValue: (base) => ({
//               ...base,
//               backgroundColor: '#ff6b6b',
//               color: 'white'
//             }),
//             multiValueLabel: (base) => ({
//               ...base,
//               color: 'white'
//             }),
//             multiValueRemove: (base) => ({
//               ...base,
//               color: 'white',
//               ':hover': { backgroundColor: '#dc3545', color: 'white' }
//             }),
//           }}
//         />

//         <button type="submit" className="btn btn-primary mt-3">Predict</button>
//       </form>

//       {prediction && (
//         <div className="alert alert-success mt-4">
//           <strong>Predicted Disease:</strong> {prediction.toUpperCase()}
//         </div>
//       )}
//     </div>
//   );
// };

// export default SymptomForm;



// import React, { useEffect, useState } from 'react';
// import Select from 'react-select';

// const SymptomForm = () => {
//   const [symptoms, setSymptoms] = useState([]);
//   const [selectedSymptoms, setSelectedSymptoms] = useState([]);
//   const [prediction, setPrediction] = useState('');

//   useEffect(() => {
//     fetch('http://localhost:5000/symptoms')
//       .then(res => res.json())
//       .then(data => {
//         const formatted = data.map(symptom => ({
//           value: symptom,
//           label: symptom.replace(/_/g, ' ')
//         }));
//         setSymptoms(formatted);
//       })
//       .catch(err => console.error('Error fetching symptoms:', err));
//   }, []);

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const symptomValues = selectedSymptoms.map(s => s.value);

//     fetch('http://localhost:5000/predict', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ symptoms: symptomValues })
//     })
//       .then(res => res.json())
//       .then(data => setPrediction(data.prediction))
//       .catch(err => console.error('Prediction error:', err));
//   };

//   // New function to generate and download the report
//   const downloadReport = () => {
//     const symptomText = selectedSymptoms.map(s => s.label).join(', ');
//     const report = `
// Health Issue Diagnosis Report
// =============================
// Selected Symptoms: ${symptomText}
// Predicted Disease: ${prediction.toUpperCase()}

// Thank you for using Health Issue Detector.
// `;

//     // Create a blob of the report text
//     const blob = new Blob([report], { type: 'text/plain' });
//     // Create a link and click it programmatically to download the file
//     const link = document.createElement('a');
//     link.href = URL.createObjectURL(blob);
//     link.download = 'Health_Diagnosis_Report.txt';
//     link.click();
//   };

//   return (
//     <div className="container mt-4" style={{ maxWidth: '700px' }}>
//       <h2 className="mb-3">🩺 Health Issue Detector</h2>
//       <p>Select the symptoms you are experiencing and click <strong>Predict</strong> to see the likely disease.</p>

//       <form onSubmit={handleSubmit}>
//         <label className="form-label fw-bold mb-2">Select Symptoms</label>
//         <Select
//           options={symptoms}
//           value={selectedSymptoms}
//           onChange={setSelectedSymptoms}
//           isMulti
//           isSearchable
//           placeholder="Search or select symptoms..."
//           closeMenuOnSelect={false}
//           styles={{
//             control: (base) => ({
//               ...base,
//               borderColor: '#0d6efd',
//               boxShadow: 'none',
//               '&:hover': { borderColor: '#0d6efd' },
//             }),
//             multiValue: (base) => ({
//               ...base,
//               backgroundColor: '#ff6b6b',
//               color: 'white'
//             }),
//             multiValueLabel: (base) => ({
//               ...base,
//               color: 'white'
//             }),
//             multiValueRemove: (base) => ({
//               ...base,
//               color: 'white',
//               ':hover': { backgroundColor: '#dc3545', color: 'white' }
//             }),
//           }}
//         />

//         <button type="submit" className="btn btn-primary mt-3">Predict</button>
//       </form>

//       {prediction && (
//         <>
//           <div className="alert alert-success mt-4">
//             <strong>Predicted Disease:</strong> {prediction.toUpperCase()}
//           </div>

//           {/* Download button after prediction */}
//           <button
//             className="btn btn-success mt-2"
//             onClick={downloadReport}
//           >
//             Download Report
//           </button>
//         </>
//       )}
//     </div>
//   );
// };

// export default SymptomForm;



// import React, { useEffect, useState } from 'react';
// import Select from 'react-select';

// const SymptomForm = ({ user }) => {
//   const [symptoms, setSymptoms] = useState([]);
//   const [selectedSymptoms, setSelectedSymptoms] = useState([]);
//   const [prediction, setPrediction] = useState('');

//   useEffect(() => {
//     fetch('http://localhost:5000/symptoms')
//       .then(res => res.json())
//       .then(data => {
//         const formatted = data.map(symptom => ({
//           value: symptom,
//           label: symptom.replace(/_/g, ' ')
//         }));
//         setSymptoms(formatted);
//       })
//       .catch(err => console.error('Error fetching symptoms:', err));
//   }, []);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const symptomValues = selectedSymptoms.map(s => s.value);

//     fetch('http://localhost:5000/predict', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ symptoms: symptomValues })
//     })
//       .then(res => res.json())
//       .then(data => setPrediction(data.prediction))
//       .catch(err => console.error('Prediction error:', err));
//   };

//   const downloadReport = () => {
//     if (!user) {
//       alert('User info not available.');
//       return;
//     }

//     const symptomText = selectedSymptoms.map(s => s.label).join(', ');
//     const report = `
// Health Issue Diagnosis Report
// =============================

// User Information:
// Name: ${user.name}
// Email: ${user.email}
// Age: ${user.age || 'N/A'}

// Selected Symptoms: ${symptomText}
// Predicted Disease: ${prediction.toUpperCase()}

// Thank you for using Health Issue Detector.
//     `;

//     const blob = new Blob([report], { type: 'text/plain' });
//     const link = document.createElement('a');
//     link.href = URL.createObjectURL(blob);
//     link.download = 'Health_Diagnosis_Report.txt';
//     link.click();
//   };

//   return (
//     <div className="container mt-4" style={{ maxWidth: '700px' }}>
//       <h2 className="mb-3">🩺 Health Issue Detector</h2>
//       <p>Select the symptoms you are experiencing and click <strong>Predict</strong> to see the likely disease.</p>

//       <form onSubmit={handleSubmit}>
//         <label className="form-label fw-bold mb-2">Select Symptoms</label>
//         <Select
//           options={symptoms}
//           value={selectedSymptoms}
//           onChange={setSelectedSymptoms}
//           isMulti
//           isSearchable
//           placeholder="Search or select symptoms..."
//           closeMenuOnSelect={false}
//           styles={{
//             control: (base) => ({
//               ...base,
//               borderColor: '#0d6efd',
//               boxShadow: 'none',
//               '&:hover': { borderColor: '#0d6efd' },
//             }),
//             multiValue: (base) => ({
//               ...base,
//               backgroundColor: '#ff6b6b',
//               color: 'white'
//             }),
//             multiValueLabel: (base) => ({
//               ...base,
//               color: 'white'
//             }),
//             multiValueRemove: (base) => ({
//               ...base,
//               color: 'white',
//               ':hover': { backgroundColor: '#dc3545', color: 'white' }
//             }),
//           }}
//         />

//         <button type="submit" className="btn btn-primary mt-3">Predict</button>
//       </form>

//       {prediction && (
//         <>
//           <div className="alert alert-success mt-4">
//             <strong>Predicted Disease:</strong> {prediction.toUpperCase()}
//           </div>

//           <button
//             className="btn btn-success mt-2"
//             onClick={downloadReport}
//           >
//             Download Report
//           </button>
//         </>
//       )}
//     </div>
//   );
// };

// export default SymptomForm;




// import React, { useEffect, useState } from 'react';
// import Select from 'react-select';

// const SymptomForm = ({ user }) => {
//   const [symptoms, setSymptoms] = useState([]);
//   const [selectedSymptoms, setSelectedSymptoms] = useState([]);
//   const [prediction, setPrediction] = useState('');

//   // Fetch list of symptoms from Flask API
//   useEffect(() => {
//     fetch('http://localhost:5000/symptoms')
//       .then(res => res.json())
//       .then(data => {
//         const formatted = data.map(symptom => ({
//           value: symptom,
//           label: symptom.replace(/_/g, ' ')
//         }));
//         setSymptoms(formatted);
//       })
//       .catch(err => console.error('Error fetching symptoms:', err));
//   }, []);

//   // Submit symptoms for prediction
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const symptomValues = selectedSymptoms.map(s => s.value);

//     fetch('http://localhost:5000/predict', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ symptoms: symptomValues })
//     })
//       .then(res => res.json())
//       .then(data => setPrediction(data.prediction))
//       .catch(err => console.error('Prediction error:', err));
//   };

//   // Download PDF report from Laravel backend
//   const downloadReport = async () => {
//     if (!user) {
//       alert('User info not available.');
//       return;
//     }

//     if (!prediction) {
//       alert('Please predict first!');
//       return;
//     }

//     const symptomValues = selectedSymptoms.map(s => s.value);

//     try {
//       const response = await fetch('http://127.0.0.1:8000/api/download-diagnosis', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${user.token}` // Auth token from login
//         },
//         body: JSON.stringify({
//           symptoms: symptomValues,
//           diagnosis: prediction,
//           date: new Date().toISOString(),
//         }),
//       });

//       if (!response.ok) {
//         throw new Error('Failed to download report');
//       }

//       const blob = await response.blob();
//       const url = window.URL.createObjectURL(blob);
//       const link = document.createElement('a');
//       link.href = url;
//       link.download = 'Health_Diagnosis_Report.pdf';
//       link.click();
//       window.URL.revokeObjectURL(url);
//     } catch (error) {
//       console.error('Download error:', error);
//       alert('Error downloading report.');
//     }
//   };

//   return (
//     <div className="container mt-4" style={{ maxWidth: '700px' }}>
//       <h2 className="mb-3" style={{ color: '#2563eb' }}>🩺 Health Issue Detector</h2>
//       <p>Select the symptoms you are experiencing and click <strong>Predict</strong> to see the likely disease.</p>

//       <form onSubmit={handleSubmit}>
//         <label className="form-label fw-bold mb-2">Select Symptoms</label>
//         <Select
//           options={symptoms}
//           value={selectedSymptoms}
//           onChange={setSelectedSymptoms}
//           isMulti
//           isSearchable
//           placeholder="Search or select symptoms..."
//           closeMenuOnSelect={false}
//           styles={{
//             control: (base) => ({
//               ...base,
//               borderColor: '#2563eb',
//               boxShadow: 'none',
//               '&:hover': { borderColor: '#2563eb' },
//             }),
//             multiValue: (base) => ({
//               ...base,
//               backgroundColor: '#2563eb',
//               color: 'white'
//             }),
//             multiValueLabel: (base) => ({
//               ...base,
//               color: 'white'
//             }),
//             multiValueRemove: (base) => ({
//               ...base,
//               color: 'white',
//               ':hover': { backgroundColor: '#1e40af', color: 'white' }
//             }),
//           }}
//         />

//         <button type="submit" className="btn btn-primary mt-3">Predict</button>
//       </form>

//       {prediction && (
//         <>
//           <div className="alert alert-success mt-4 shadow-sm">
//             <strong>Predicted Disease:</strong> {prediction.toUpperCase()}
//           </div>

//           <div className="card mt-4 p-3 border-0 shadow-sm rounded">
//             <h5 style={{ color: '#1f2937' }}>User Information</h5>
//             <p><strong>Name:</strong> {user.name}</p>
//             <p><strong>Age:</strong> {user.age || 'N/A'}</p>
//             <p><strong>Gender:</strong> {user.gender || 'N/A'}</p>
//           </div>

//           <button
//             className="btn btn-success mt-3"
//             onClick={downloadReport}
//           >
//             📄 Download Report (PDF)
//           </button>
//         </>
//       )}
//     </div>
//   );
// };

// export default SymptomForm;


// import React, { useEffect, useState } from 'react';
// import Select from 'react-select';
// import './SymptomForm.css'; // Your external CSS file

// const SymptomForm = ({ user }) => {
//   const [symptoms, setSymptoms] = useState([]);
//   const [selectedSymptoms, setSelectedSymptoms] = useState([]);
//   const [prediction, setPrediction] = useState('');

//   useEffect(() => {
//     fetch('http://localhost:5000/symptoms')
//       .then(res => res.json())
//       .then(data => {
//         const formatted = data.map(symptom => ({
//           value: symptom,
//           label: symptom.replace(/_/g, ' ')
//         }));
//         setSymptoms(formatted);
//       })
//       .catch(err => console.error('Error fetching symptoms:', err));
//   }, []);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const symptomValues = selectedSymptoms.map(s => s.value);

//     fetch('http://localhost:5000/predict', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ symptoms: symptomValues })
//     })
//       .then(res => res.json())
//       .then(data => setPrediction(data.prediction))
//       .catch(err => console.error('Prediction error:', err));
//   };

//   const downloadReport = async () => {
//     if (!user || !prediction) return alert(!user ? 'User info not available.' : 'Please predict first!');

//     const symptomValues = selectedSymptoms.map(s => s.value);

//     try {
//       const response = await fetch('http://127.0.0.1:8000/api/download-diagnosis', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${user.token}`,
//         },
//         body: JSON.stringify({
//           symptoms: symptomValues,
//           diagnosis: prediction,
//           date: new Date().toISOString(),
//         }),
//       });

//       if (!response.ok) throw new Error('Failed to download report');

//       const blob = await response.blob();
//       const url = window.URL.createObjectURL(blob);
//       const link = document.createElement('a');
//       link.href = url;
//       link.download = 'Health_Diagnosis_Report.pdf';
//       link.click();
//       window.URL.revokeObjectURL(url);
//     } catch (error) {
//       console.error('Download error:', error);
//       alert('Error downloading report.');
//     }
//   };

//   return (
//     <div className="symptom-container">
//       <h2 className="symptom-title"> Health Issue Detector</h2>
//       <p className="symptom-desc">
//         Select the symptoms you are experiencing and click <strong>Predict</strong> to see the likely disease.
//       </p>

//       <form onSubmit={handleSubmit} className="symptom-form">
//         <label className="symptom-label">Select Symptoms</label>
//         <Select
//           options={symptoms}
//           value={selectedSymptoms}
//           onChange={setSelectedSymptoms}
//           isMulti
//           isSearchable
//           placeholder="Search or select symptoms..."
//           closeMenuOnSelect={false}
//           classNamePrefix="react-select" // This allows CSS targeting
//         />

//         <button type="submit" className="btn-green">Predict</button>
//       </form>

//       {prediction && (
//         <>
//           <div className="prediction-box">
//             <strong>Predicted Disease:</strong> {prediction.toUpperCase()}
//           </div>

//           <div className="user-card">
//             <h4>User Information</h4>
//             <p><strong>Name:</strong> {user.name}</p>
//             <p><strong>Age:</strong> {user.age || 'N/A'}</p>
//             <p><strong>Gender:</strong> {user.gender || 'N/A'}</p>
//           </div>

//           <button className="btn-download" onClick={downloadReport}>
//             📄 Download Report (PDF)
//           </button>
//         </>
//       )}
//     </div>
//   );
// };

// export default SymptomForm;


import React, { useEffect, useState } from 'react';
import Select from 'react-select';
import './SymptomForm.css'; // Your external CSS file

const SymptomForm = ({ user }) => {
  const [symptoms, setSymptoms] = useState([]);
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [prediction, setPrediction] = useState('');

  useEffect(() => {
    let isMounted = true; // flag to check if component is mounted

    // Fetch symptoms from API
    fetch('http://localhost:5000/symptoms')
      .then(res => res.json())
      .then(data => {
        if (isMounted) {
          const formatted = data.map(symptom => ({
            value: symptom,
            label: symptom.replace(/_/g, ' ')
          }));
          setSymptoms(formatted);  // update state only if mounted
        }
      })
      .catch(err => console.error('Error fetching symptoms:', err));

    // Cleanup function to set isMounted to false when the component unmounts
    return () => { isMounted = false; };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const symptomValues = selectedSymptoms.map(s => s.value);

    fetch('http://localhost:5000/predict', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ symptoms: symptomValues })
    })
      .then(res => res.json())
      .then(data => setPrediction(data.prediction))
      .catch(err => console.error('Prediction error:', err));
  };

  const downloadReport = async () => {
    if (!user || !prediction) return alert(!user ? 'User info not available.' : 'Please predict first!');

    const symptomValues = selectedSymptoms.map(s => s.value);

    try {
      const response = await fetch('http://127.0.0.1:8000/api/download-diagnosis', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`,
        },
        body: JSON.stringify({
          symptoms: symptomValues,
          diagnosis: prediction,
          date: new Date().toISOString(),
        }),
      });

      if (!response.ok) throw new Error('Failed to download report');

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Health_Diagnosis_Report.pdf';
      link.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download error:', error);
      alert('Error downloading report.');
    }
  };

  return (
    <div className="symptom-container">
      <h2 className="symptom-title"> Health Issue Detector</h2>
      <p className="symptom-desc">
        Select the symptoms you are experiencing and click <strong>Predict</strong> to see the likely disease.
      </p>

      <form onSubmit={handleSubmit} className="symptom-form">
        <label className="symptom-label">Select Symptoms</label>
        <Select
          options={symptoms}
          value={selectedSymptoms}
          onChange={setSelectedSymptoms}
          isMulti
          isSearchable
          placeholder="Search or select symptoms..."
          closeMenuOnSelect={false}
          classNamePrefix="react-select" // This allows CSS targeting
        />

        <button type="submit" className="btn-green">Predict</button>
      </form>

      {prediction && (
        <>
          <div className="prediction-box">
            <strong>Predicted Disease:</strong> {prediction.toUpperCase()}
          </div>

          <div className="user-card">
            <h4>User Information</h4>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Age:</strong> {user.age || 'N/A'}</p>
            <p><strong>Gender:</strong> {user.gender || 'N/A'}</p>
          </div>

          <button className="btn-download" onClick={downloadReport}>
            📄 Download Report (PDF)
          </button>
        </>
      )}
    </div>
  );
};

export default SymptomForm;