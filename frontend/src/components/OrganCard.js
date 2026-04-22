import React from "react";

export default function OrganCard({ name, image, selected, setSelected }) {
  const isActive = selected === name;

  return (
    <div
      onClick={() => setSelected(name)}
      style={{
        background: isActive ? "#2563EB" : "white",
        color: isActive ? "white" : "#1E293B",
        borderRadius: "18px",
        padding: "20px",
        cursor: "pointer",
        textAlign: "center",
        boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
        transition: "0.3s ease",
        transform: isActive ? "scale(1.05)" : "scale(1)"
      }}
    >
      <div
        style={{
          height: "120px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "15px"
        }}
      >
        <img
          src={image}
          alt={name}
          style={{
            maxWidth: "100%",
            maxHeight: "100%",
            objectFit: "contain"
          }}
        />
      </div>

      <h4 style={{ margin: 0 }}>{name}</h4>
    </div>
  );
}
