import React from "react";
import BloodGroupLab from "../components/LabSimulator";

export default function Lab() {
  return (
    <div className="lab-page">

      {/* PAGE HEADER */}
      <div className="lab-header">
        <h1>Virtual Laboratory</h1>
        <p>
          Perform guided virtual experiments for pharmacy and anatomy education.
        </p>
      </div>

      {/* LAB CONTENT CARD */}
      <div className="lab-container">
        <BloodGroupLab />
      </div>

    </div>
  );
}