import React, { useEffect, useState } from "react";
// import AdminLayout from "../components/AdminLayout";
import AdminLayout from '../../layouts/AdminLayout';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ total_users: 0, total_messages: 0, total_diagnoses: 0 });
  const [recentMessages, setRecentMessages] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/api/admin/stats")
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(err => console.error(err));

    fetch("http://localhost:8000/api/admin/messages")
      .then(res => res.json())
      .then(data => setRecentMessages(data.slice(0, 5))) // only show latest 5
      .catch(err => console.error(err));
  }, []);

  return (
    <AdminLayout>
      <h1>📊 Dashboard</h1>

      <div className="stats">
        <div className="card">👤 Users: {stats.total_users}</div>
        <div className="card">💬 Messages: {stats.total_messages}</div>
        <div className="card">🩺 Diagnoses: {stats.total_diagnoses}</div>
      </div>

      <h2 style={{ marginTop: "2rem" }}>📩 Recent Messages</h2>
      <div className="messages-preview">
        {recentMessages.length === 0 ? (
          <p>No messages yet.</p>
        ) : (
          recentMessages.map((msg, i) => (
            <div key={i} className="message-card">
              <h4>{msg.name}</h4>
              <p>{msg.message}</p>
              <small>{new Date(msg.created_at).toLocaleString()}</small>
            </div>
          ))
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;