import React from "react";
import ReactMarkdown from "react-markdown";

export default function AIPanel({ selected, answer, loading }) {
  return (
    <div>
      <h2 style={{ color: "#2563EB", marginBottom: "20px" }}>
        {selected || "Select an Organ"}
      </h2>

      {loading && <p>Generating explanation...</p>}

      {answer && (
        <div
          style={{
            background: "#F1F5F9",
            padding: "25px",
            borderRadius: "16px",
            lineHeight: "1.7"
          }}
        >
          <ReactMarkdown>{answer}</ReactMarkdown>
        </div>
      )}

      {!selected && (
        <p style={{ color: "#64748B" }}>
          Click an organ to view AI explanation.
        </p>
      )}
    </div>
  );
}
