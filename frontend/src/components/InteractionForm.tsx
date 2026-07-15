import { useState } from "react";
import { saveInteraction } from "../services/interactionService";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { setInteraction } from "../redux/slices/interactionSlice";

export default function InteractionForm() {
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const dispatch = useAppDispatch();
  const interaction = useAppSelector((state) => state.interaction);
  
  const showToast = (message: string, type: "success" | "error") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const result = await saveInteraction(interaction);
      showToast(result.message || "Saved successfully!", "success");
      
      if (result && result.data) {
        dispatch(setInteraction(result.data));
      }
      console.log(result);
    } catch (error) {
      console.error(error);
      showToast("Failed to save interaction", "error");
    } finally {
      setLoading(false);
    }
  };

  // 1. Empty State Illustration when no interaction data is loaded
  if (!interaction.hcp_name) {
    return (
      <div
        className="fade-in"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "var(--card-bg)",
          border: "1px solid var(--border)",
          borderRadius: "16px",
          padding: "48px 32px",
          boxShadow: "var(--shadow-md)",
          height: "calc(100vh - 120px)",
          minHeight: "550px",
          textAlign: "center",
          transition: "box-shadow 0.3s ease",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "84px",
            height: "84px",
            borderRadius: "50%",
            backgroundColor: "var(--primary-light)",
            color: "var(--primary)",
            marginBottom: "24px",
            boxShadow: "0 8px 16px -6px rgba(37, 99, 235, 0.15)",
          }}
        >
          {/* Custom Medical Folder Icon */}
          <svg
            width="38"
            height="38"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
            <line x1="12" y1="11" x2="12" y2="17" />
            <line x1="9" y1="14" x2="15" y2="14" />
          </svg>
        </div>
        <h3
          style={{
            fontSize: "16px",
            fontWeight: "600",
            color: "var(--text)",
            marginBottom: "8px",
            letterSpacing: "-0.01em",
          }}
        >
          No Active HCP Interaction
        </h3>
        <p
          style={{
            fontSize: "14px",
            color: "var(--text-muted)",
            maxWidth: "340px",
            lineHeight: "1.6",
            margin: 0,
          }}
        >
          Search for an existing HCP (e.g. click <i>"Search Dr. Robert"</i>) or describe a new visit details to log data.
        </p>
      </div>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        backgroundColor: "var(--card-bg)",
        border: "1px solid var(--border)",
        borderRadius: "16px",
        padding: "24px",
        boxShadow: "var(--shadow-md)",
        height: "calc(100vh - 120px)",
        minHeight: "550px",
        overflowY: "auto",
        transition: "box-shadow 0.3s ease",
      }}
    >
      {/* 2. Custom Hot-Toast Style Notifications */}
      {toast && (
        <div
          style={{
            position: "fixed",
            top: "24px",
            left: "50%",
            transform: "translateX(-50%)",
            backgroundColor: "#ffffff",
            color: "#334155",
            padding: "10px 18px",
            borderRadius: "8px",
            boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
            fontSize: "14px",
            fontWeight: "500",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            zIndex: 10000,
            border: "1px solid #e2e8f0",
            animation: "slideDown 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards",
          }}
        >
          {toast.type === "success" ? (
            <div style={{
              width: "20px",
              height: "20px",
              borderRadius: "50%",
              backgroundColor: "#d1fae5",
              color: "#10b981",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
          ) : (
            <div style={{
              width: "20px",
              height: "20px",
              borderRadius: "50%",
              backgroundColor: "#fee2e2",
              color: "#ef4444",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
          )}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Form Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid var(--border)",
          paddingBottom: "18px",
          marginBottom: "20px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ fontSize: "20px" }}>📋</span>
          <h2 style={{ fontSize: "16px", fontWeight: "600", color: "var(--text)", margin: 0 }}>
            CRM Interaction Details
          </h2>
        </div>
        <span
          style={{
            fontSize: "11px",
            fontWeight: "700",
            color: interaction.id > 0 ? "var(--primary)" : "var(--text-muted)",
            backgroundColor: interaction.id > 0 ? "var(--primary-light)" : "#f1f5f9",
            padding: "4px 8px",
            borderRadius: "6px",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          {interaction.id > 0 ? `Existing ID: ${interaction.id}` : "New Record"}
        </span>
      </div>

      {/* Form Fields Grid */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", flex: 1 }}>
        {/* Row 1: HCP Name & Type */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          {/* HCP Name */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label style={{ fontSize: "12px", fontWeight: "600", color: "#475569" }}>HCP Name</label>
            <div style={{ position: "relative" }}>
              <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v-2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </span>
              <input
                value={interaction.hcp_name}
                readOnly
                placeholder="Doctor's Name"
                style={{
                  width: "100%",
                  padding: "10px 12px 10px 36px",
                  fontSize: "14px",
                  fontWeight: "500",
                  borderRadius: "10px",
                  border: "1.5px solid var(--border)",
                  backgroundColor: "#f8fafc",
                  color: "#334155",
                  outline: "none",
                }}
              />
            </div>
          </div>

          {/* Interaction Type */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label style={{ fontSize: "12px", fontWeight: "600", color: "#475569" }}>Interaction Type</label>
            <div style={{ position: "relative" }}>
              <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              </span>
              <input
                value={interaction.interaction_type}
                readOnly
                placeholder="Meeting Type"
                style={{
                  width: "100%",
                  padding: "10px 12px 10px 36px",
                  fontSize: "14px",
                  fontWeight: "500",
                  borderRadius: "10px",
                  border: "1.5px solid var(--border)",
                  backgroundColor: "#f8fafc",
                  color: "#334155",
                  outline: "none",
                }}
              />
            </div>
          </div>
        </div>

        {/* Row 2: Date & Sentiment */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          {/* Interaction Date */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label style={{ fontSize: "12px", fontWeight: "600", color: "#475569" }}>Interaction Date</label>
            <div style={{ position: "relative" }}>
              <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </span>
              <input
                value={interaction.interaction_date}
                readOnly
                placeholder="Date/Time"
                style={{
                  width: "100%",
                  padding: "10px 12px 10px 36px",
                  fontSize: "14px",
                  fontWeight: "500",
                  borderRadius: "10px",
                  border: "1.5px solid var(--border)",
                  backgroundColor: "#f8fafc",
                  color: "#334155",
                  outline: "none",
                }}
              />
            </div>
          </div>

          {/* Sentiment */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label style={{ fontSize: "12px", fontWeight: "600", color: "#475569" }}>Sentiment</label>
            <div style={{ position: "relative" }}>
              <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </span>
              <input
                value={interaction.sentiment}
                readOnly
                placeholder="Sentiment Result"
                style={{
                  width: "100%",
                  padding: "10px 12px 10px 36px",
                  fontSize: "14px",
                  fontWeight: "600",
                  borderRadius: "10px",
                  border: "1.5px solid var(--border)",
                  backgroundColor:
                    interaction.sentiment.toLowerCase() === "positive"
                      ? "var(--success-light)"
                      : interaction.sentiment.toLowerCase() === "negative"
                      ? "#fef2f2"
                      : "#f8fafc",
                  color:
                    interaction.sentiment.toLowerCase() === "positive"
                      ? "var(--success)"
                      : interaction.sentiment.toLowerCase() === "negative"
                      ? "#ef4444"
                      : "#334155",
                  outline: "none",
                }}
              />
            </div>
          </div>
        </div>

        {/* Row 3: Topics Discussed */}
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <label style={{ fontSize: "12px", fontWeight: "600", color: "#475569" }}>Topics Discussed</label>
          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: "12px", top: "14px", color: "var(--text-muted)" }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </span>
            <textarea
              value={interaction.topics_discussed}
              readOnly
              placeholder="Discussion Summary"
              rows={3}
              style={{
                width: "100%",
                padding: "10px 12px 10px 36px",
                fontSize: "14px",
                fontFamily: "var(--font-family)",
                borderRadius: "10px",
                border: "1.5px solid var(--border)",
                backgroundColor: "#f8fafc",
                color: "#334155",
                resize: "none",
                outline: "none",
                lineHeight: "1.5",
              }}
            />
          </div>
        </div>

        {/* Row 4: Materials Shared */}
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <label style={{ fontSize: "12px", fontWeight: "600", color: "#475569" }}>Materials Shared</label>
          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: "12px", top: "14px", color: "var(--text-muted)" }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </span>
            <textarea
              value={interaction.materials_shared}
              readOnly
              placeholder="Shared Documents / Samples"
              rows={2}
              style={{
                width: "100%",
                padding: "10px 12px 10px 36px",
                fontSize: "14px",
                fontFamily: "var(--font-family)",
                borderRadius: "10px",
                border: "1.5px solid var(--border)",
                backgroundColor: "#f8fafc",
                color: "#334155",
                resize: "none",
                outline: "none",
                lineHeight: "1.5",
              }}
            />
          </div>
        </div>

        {/* Row 5: Outcomes */}
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <label style={{ fontSize: "12px", fontWeight: "600", color: "#475569" }}>Meeting Outcomes (Summary)</label>
          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: "12px", top: "14px", color: "var(--text-muted)" }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 11 12 14 22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
              </svg>
            </span>
            <textarea
              value={interaction.outcomes}
              readOnly
              placeholder="Summary/Outcomes will appear here..."
              rows={3}
              style={{
                width: "100%",
                padding: "10px 12px 10px 36px",
                fontSize: "14px",
                fontFamily: "var(--font-family)",
                borderRadius: "10px",
                border: "1.5px solid var(--border)",
                backgroundColor: "#f8fafc",
                color: "#334155",
                resize: "none",
                outline: "none",
                lineHeight: "1.5",
              }}
            />
          </div>
        </div>

        {/* Row 6: Follow Up */}
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <label style={{ fontSize: "12px", fontWeight: "600", color: "#475569" }}>Follow-up Actions</label>
          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: "12px", top: "14px", color: "var(--text-muted)" }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 10 20 15 15 20" />
                <path d="M4 4v7a4 4 0 0 0 4 4h12" />
              </svg>
            </span>
            <textarea
              value={interaction.follow_up}
              readOnly
              placeholder="Recommendations will appear here..."
              rows={2}
              style={{
                width: "100%",
                padding: "10px 12px 10px 36px",
                fontSize: "14px",
                fontFamily: "var(--font-family)",
                borderRadius: "10px",
                border: "1.5px solid var(--border)",
                backgroundColor: "#f8fafc",
                color: "#334155",
                resize: "none",
                outline: "none",
                lineHeight: "1.5",
              }}
            />
          </div>
        </div>
      </div>

      {/* Save Button */}
      <button
        disabled={loading || !interaction.hcp_name}
        onClick={handleSave}
        style={{
          marginTop: "24px",
          width: "100%",
          padding: "12px",
          borderRadius: "12px",
          backgroundColor: !interaction.hcp_name || loading ? "#cbd5e1" : "var(--success)",
          color: "#ffffff",
          fontSize: "14px",
          fontWeight: "600",
          border: "none",
          cursor: !interaction.hcp_name || loading ? "not-allowed" : "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "8px",
          boxShadow: !interaction.hcp_name || loading ? "none" : "0 4px 6px -1px rgba(22, 163, 74, 0.2)",
          transition: "all 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
        onMouseOver={(e) => {
          if (interaction.hcp_name && !loading) {
            e.currentTarget.style.backgroundColor = "var(--success-hover)";
            e.currentTarget.style.transform = "translateY(-1px)";
            e.currentTarget.style.boxShadow = "0 6px 12px -2px rgba(22, 163, 74, 0.3)";
          }
        }}
        onMouseOut={(e) => {
          if (interaction.hcp_name && !loading) {
            e.currentTarget.style.backgroundColor = "var(--success)";
            e.currentTarget.style.transform = "none";
            e.currentTarget.style.boxShadow = "0 4px 6px -1px rgba(22, 163, 74, 0.2)";
          }
        }}
      >
        {loading ? (
          <div
            className="spin"
            style={{
              width: "16px",
              height: "16px",
              border: "2px solid #ffffff",
              borderTopColor: "transparent",
              borderRadius: "50%",
            }}
          />
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
            <polyline points="17 21 17 13 7 13 7 21" />
            <polyline points="7 3 7 8 15 8" />
          </svg>
        )}
        Save Interaction
      </button>
    </div>
  );
}