import React from "react";
import "./ProfileCard.css";
import profileImage from "../assets/profile.jpg";

function ProfileCard() {
  return (
    <div className="profile-card">
      <img src={profileImage} alt="Profile" />

      <h2>Sonia</h2>
      <p>Web Developer</p>

      <button>View Profile</button>
    </div>
  );
}

export default ProfileCard;