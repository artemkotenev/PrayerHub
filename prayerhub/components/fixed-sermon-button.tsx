"use client";

import React, { useState } from "react";

export function FixedNewSermonButton({
  color = "#C41E3A",
  topOffset = 40,
  rightOffset = 10,
}: {
  color?: string;
  topOffset?: number;
  rightOffset?: number;
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [recurringInterval, setRecurringInterval] = useState<string | null>(null);

  const buttonStyle: React.CSSProperties = {
    borderRadius: "12px",
    backgroundColor: "#f0f0f0",
    padding: 4,
    display: "inline-block",
  };

  const innerButtonStyle: React.CSSProperties = {
    borderRadius: "12px",
    backgroundColor: "#fff",
    color: "#333",
    padding: "10px 20px",
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "1rem",
    width: "100%",
    textAlign: "center",
    transition: "background-color 0.3s ease, color 0.3s ease",
  };

  const [hovered, setHovered] = useState(false);

  const inputStyle: React.CSSProperties = {
    width: "100%",
    marginBottom: 12,
    marginTop: 4,
    padding: 8,
    borderRadius: 6,
    border: "1px solid #ccc",
    backgroundColor: "#fafafa", // slightly different bg
    fontSize: "1rem",
    resize: "vertical",
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      alert("Event created successfully!");
      setIsProcessing(false);
      setModalOpen(false);
      setRecurringInterval(null);
    }, 2000);
  };

  return (
    <>
      <header
        style={{
          position: "fixed",
          top: topOffset,
          right: rightOffset,
          zIndex: 1000,
          width: 140,
        }}
      >
        <div style={buttonStyle}>
          <button
            type="button"
            style={{
              ...innerButtonStyle,
              backgroundColor: hovered ? color : innerButtonStyle.backgroundColor,
              color: hovered ? "#fff" : innerButtonStyle.color,
            }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onClick={() => setModalOpen(true)}
            disabled={isProcessing}
          >
            New Sermon
          </button>
        </div>
      </header>

      {modalOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1100,
            padding: 16,
          }}
          onClick={() => !isProcessing && setModalOpen(false)}
        >
          <form
            onSubmit={handleSubmit}
            style={{
              backgroundColor: "white",
              padding: 24,
              borderRadius: 8,
              maxWidth: 400,
              width: "100%",
              position: "relative",
              boxSizing: "border-box",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={{ marginBottom: 16, textAlign: "center" }}>
              Schedule New Sermon/Teaching
            </h2>

            <input
              type="text"
              name="title"
              placeholder="Sermon/Teaching Name..."
              required
              disabled={isProcessing}
              style={inputStyle}
            />

            <input
              type="date"
              name="date"
              required
              disabled={isProcessing}
              style={inputStyle}
            />

            <input
              type="time"
              name="startTime"
              required
              disabled={isProcessing}
              style={inputStyle}
            />

            <input
              type="time"
              name="endTime"
              required
              disabled={isProcessing}
              style={inputStyle}
            />

            <input
              type="text"
              name="location"
              placeholder="Location..."
              required
              disabled={isProcessing}
              style={inputStyle}
            />

            <textarea
              name="description"
              placeholder="Description..."
              rows={3}
              disabled={isProcessing}
              style={{ ...inputStyle, resize: "vertical" }}
            />

            <label
              htmlFor="recurring"
              style={{ display: "block", marginBottom: 8, marginTop: 12 }}
            >
              Recurring event?
            </label>
            <select
              id="recurring"
              name="recurring"
              disabled={isProcessing}
              value={recurringInterval ?? ""}
              onChange={(e) => setRecurringInterval(e.target.value || null)}
              style={{
                ...inputStyle,
                backgroundColor: recurringInterval ? "#fff" : "#fafafa",
              }}
            >
              <option value="">No</option>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="fortnightly">Fortnightly</option>
              <option value="monthly">Monthly</option>
              <option value="yearly">Yearly</option>
            </select>

            <button
              type="submit"
              disabled={isProcessing}
              style={{
                padding: "10px 20px",
                borderRadius: 8,
                backgroundColor: color,
                color: "white",
                fontWeight: "bold",
                border: "none",
                cursor: isProcessing ? "not-allowed" : "pointer",
                width: "100%",
                marginTop: 16,
              }}
            >
              {isProcessing ? "Your event is being processed..." : "Send"}
            </button>
          </form>
        </div>
      )}
    </>
  );
}
