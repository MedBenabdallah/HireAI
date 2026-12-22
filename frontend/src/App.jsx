import React, { useState } from "react";
import Layout from "./components/Layout.jsx";
import CVAnalyzer from "./components/CVAnalyzer.jsx";
import InterviewSimulator from "./components/InterviewSimulator.jsx";
import CareerOrientation from "./components/CareerOrientation.jsx";
import "./index.css";

export default function App() {
  const [activeTab, setActiveTab] = useState("cv");

  return (
    <Layout>
      <div className="tabs">
        <button
          className={`tab-button ${activeTab === "cv" ? "active" : ""}`}
          onClick={() => setActiveTab("cv")}
        >
          📄 CV
        </button>
        <button
          className={`tab-button ${activeTab === "interview" ? "active" : ""}`}
          onClick={() => setActiveTab("interview")}
        >
          🎤 Entretien
        </button>
        <button
          className={`tab-button ${activeTab === "orientation" ? "active" : ""}`}
          onClick={() => setActiveTab("orientation")}
        >
          🚀 Orientation
        </button>
      </div>

      <div className="tab-content">
        {activeTab === "cv" && <CVAnalyzer />}
        {activeTab === "interview" && <InterviewSimulator />}
        {activeTab === "orientation" && <CareerOrientation />}
      </div>
    </Layout>
  );
}
