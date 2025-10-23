// src/components/Profile.js
import React from "react";

export default function Profile({ user }) {
  if (!user) return <p className="text-center mt-5">No user data found.</p>;

  return (
    <div className="container py-5">
      <h2 className="mb-4">👤 My Profile</h2>

      <div className="card shadow-sm p-4 mb-3">
        <h5>Personal Info</h5>
        <p><strong>Name:</strong> {user.firstName} {user.lastName}</p>
        <p><strong>Email:</strong> {user.email}</p>
      </div>

      <div className="card shadow-sm p-4 mb-3">
        <h5>EV Details</h5>
        <p><strong>EV Model:</strong> {user.evDetails?.model || "-"}</p>
        <p><strong>Battery ID:</strong> {user.evDetails?.batteryId || "-"}</p>
      </div>

      <a href="/settings" className="btn btn-primary">Edit Settings</a>
    </div>
  );
}
