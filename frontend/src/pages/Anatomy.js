import React, { useState, useEffect } from "react";
import axios from "axios";
import AIPanel from "../components/AIPanel";
import OrganCard from "../components/OrganCard";

export default function Anatomy() {
  const [selected, setSelected] = useState(null);
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const organs = [
    { name: "Brain", image: "/organs/brain.png" },
    { name: "Heart", image: "/organs/heart.png" },
    { name: "Lungs", image: "/organs/lungs.jpg" },
    { name: "Liver", image: "/organs/liver.jpg" },
    { name: "Kidney", image: "/organs/kidney.jpg" },
    { name: "Bone", image: "/organs/bone.jpg" },
    { name: "Stomach", image: "/organs/stomach.jpg" },
    { name: "Nervous System", image: "/organs/nervous.png" },
    { name: "Digestive System", image: "/organs/digestive.jpg" }
  ];

  const askAI = async (organName) => {
    try {
      setLoading(true);
      setAnswer("");

      const res = await axios.post("http://127.0.0.1:5000/ask-ai", {
        question: `Explain ${organName} in simple structured medical terms for pharmacy students`
      });

      setAnswer(res.data.answer);
    } catch (error) {
      console.error(error);
      setAnswer("Error fetching AI explanation.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selected) {
      askAI(selected);
    }
  }, [selected]);

  return (
    <div
      style={{
        display: "flex",
        height: "90vh",
        background: "#F4F7FF"
      }}
    >
      {/* LEFT SIDE */}
      <div
        style={{
          width: "60%",
          padding: "40px",
          overflowY: "auto"
        }}
      >
        <h2 style={{ marginBottom: "30px" }}>
          Explore Human Anatomy
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))",
            gap: "25px"
          }}
        >
          {organs.map((organ) => (
            <OrganCard
              key={organ.name}
              name={organ.name}
              image={organ.image}
              selected={selected}
              setSelected={setSelected}
            />
          ))}
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div
        style={{
          width: "40%",
          padding: "40px",
          background: "white",
          borderLeft: "1px solid #E2E8F0",
          overflowY: "auto"
        }}
      >
        <AIPanel
          selected={selected}
          answer={answer}
          loading={loading}
        />
      </div>
    </div>
  );
}
