import React from "react";

export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Search by name..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{
        marginBottom: "20px",
        padding: "10px",
        width: "100%",
        border: "1px solid #ccc",
        borderRadius: "5px"
      }}
    />
  );
}
