// src/pages/user/UserProfile.js
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const UserProfile = ({ user }) => {
  const { username } = useParams();
  const [profileData, setProfileData] = useState(user); // start with logged-in user data

  useEffect(() => {
    // Optional: fetch extra info from backend
    // Example: fetch(`/api/user-profile/${username}`)
    const fetchProfile = async () => {
      try {
        const res = await fetch(`https://joi-unmutant-trickishly.ngrok-free.dev/api/user-profile/${username}`, {
          headers: {
            Authorization: `Bearer ${user?.token}`,
          },
        });
        if (res.ok) {
          const data = await res.json();
          setProfileData(data);
        } else {
          console.error("Failed to fetch profile");
        }
      } catch (err) {
        console.error("Error fetching profile:", err);
      }
    };

    // Only fetch if username is different from current user
    if (username !== user.name) {
      fetchProfile();
    }
  }, [username, user]);

  if (!profileData) return <p>Loading profile...</p>;

  return (
    <div>
      <h1>Profile of {profileData.name}</h1>
      <p><strong>Email:</strong> {profileData.email}</p>
      <p><strong>Role:</strong> {profileData.role}</p>
      {/* Add more fields if needed */}
    </div>
  );
};

export default UserProfile;
