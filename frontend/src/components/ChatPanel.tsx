import { useState } from "react";
import { sendMessage } from "../services/chatService";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { setInteraction } from "../redux/slices/interactionSlice";

export default function ChatPanel() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [lastResponse, setLastResponse] = useState<string | null>(null);
  
  const dispatch = useAppDispatch(); 
  const interaction = useAppSelector((state) => state.interaction);

  const handleSend = async (customMessage?: string) => {
    const textToSend = customMessage || message;
    if (!textToSend.trim() || loading) return;

    setLoading(true);
    setLastResponse(null);

    try {
      const result = await sendMessage(textToSend, interaction);
      console.log(result);

      if (result.tool === "search_hcp") {
        if (result.response.length > 0) {
          dispatch(setInteraction(result.response[0]));
          
          if (result.response[0].hcp_name === "No interactions found") {
            setLastResponse("No interactions found for that doctor.");
          } else {
            setLastResponse(`Successfully found record for ${result.response[0].hcp_name}.`);
          }
        } else {
          setLastResponse("No interactions found.");
        }
      } else {
        if (result.data && Object.keys(result.data).length > 0) {
          dispatch(setInteraction(result.data));
        }
        if (result.response) {
          setLastResponse(typeof result.response === "string" ? result.response : JSON.stringify(result.response));
        } else {
          setLastResponse("Interaction updated successfully.");
        }
      }

      if (!customMessage) {
        setMessage("");
      }
    } catch (error) {
      console.error(error);
      setLastResponse("Sorry, there was an error processing your request.");
    } finally {
      setLoading(false);
    }
  };

  const handleChipClick = (text: string) => {
    setMessage(text);
  };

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
        transition: "box-shadow 0.3s ease",
      }}
    >
      {/* AI Assistant Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "14px",
          borderBottom: "1px solid var(--border)",
          paddingBottom: "18px",
          marginBottom: "20px",
        }}
      >
        <div style={{ position: "relative" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "44px",
              height: "44px",
              borderRadius: "12px",
              backgroundColor: "var(--primary-light)",
              color: "var(--primary)",
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 8V4H8" />
              <rect width="16" height="12" x="4" y="8" rx="2" />
              <path d="M2 14h2" />
              <path d="M20 14h2" />
              <path d="M15 13v2" />
              <path d="M9 13v2" />
            </svg>
          </div>
          <span
            style={{
              position: "absolute",
              bottom: "-2px",
              right: "-2px",
              width: "12px",
              height: "12px",
              borderRadius: "50%",
              backgroundColor: "#10b981",
              border: "2px solid #ffffff",
              boxShadow: "0 0 0 2px rgba(16, 185, 129, 0.2)",
            }}
          />
        </div>
        <div>
          <h2
            style={{
              fontSize: "15px",
              fontWeight: "600",
              color: "var(--text)",
              margin: 0,
            }}
          >
            Aura AI Agent
          </h2>
          <span
            style={{
              fontSize: "12px",
              color: "var(--text-muted)",
              display: "flex",
              alignItems: "center",
              gap: "4px",
            }}
          >
            Ready to extract & edit interaction data
          </span>
        </div>
      </div>

      {/* Response Display Box */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          marginBottom: "20px",
          padding: "16px",
          borderRadius: "12px",
          backgroundColor: "#f8fafc",
          border: "1px dashed var(--border)",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        {lastResponse ? (
          <div
            className="fade-in"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "8px",
            }}
          >
            <span
              style={{
                fontSize: "11px",
                fontWeight: "600",
                color: "var(--primary)",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              AI Assistant Response
            </span>
            <div
              style={{
                backgroundColor: "#ffffff",
                border: "1px solid var(--border)",
                borderRadius: "0px 16px 16px 16px",
                padding: "14px 18px",
                fontSize: "14px",
                lineHeight: "1.6",
                color: "#334155",
                boxShadow: "var(--shadow-sm)",
                maxWidth: "90%",
                whiteSpace: "pre-line",
              }}
            >
              {lastResponse}
            </div>
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              height: "100%",
              textAlign: "center",
              color: "var(--text-muted)",
              padding: "20px",
            }}
          >
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#94a3b8"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ marginBottom: "12px" }}
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            <p style={{ fontSize: "14px", fontWeight: "500", marginBottom: "4px" }}>
              Welcome to Aura Copilot
            </p>
            <p style={{ fontSize: "12px", maxWidth: "260px" }}>
              Describe a new HCP meeting, search for a doctor, or modify details below.
            </p>
          </div>
        )}

        {loading && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              alignSelf: "flex-start",
              backgroundColor: "var(--primary-light)",
              borderRadius: "20px",
              padding: "8px 16px",
              border: "1px solid rgba(37, 99, 235, 0.1)",
            }}
          >
            <div
              className="spin"
              style={{
                width: "14px",
                height: "14px",
                border: "2px solid var(--primary)",
                borderTopColor: "transparent",
                borderRadius: "50%",
              }}
            />
            <span
              style={{
                fontSize: "12px",
                fontWeight: "500",
                color: "var(--primary)",
              }}
            >
              Analyzing and extracting details...
            </span>
          </div>
        )}
      </div>

      {/* Suggested Quick Prompts Grid */}
      <div style={{ marginBottom: "14px" }}>
        <span
          style={{
            display: "block",
            fontSize: "11px",
            fontWeight: "600",
            color: "var(--text-muted)",
            marginBottom: "8px",
          }}
        >
          Quick Suggestions
        </span>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {[
            "Search Dr. Robert",
            "Change sentiment to Negative",
            "Generate summary",
            "Suggest follow-up",
          ].map((suggestion, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleChipClick(suggestion)}
              style={{
                fontSize: "12px",
                fontWeight: "500",
                color: "#475569",
                backgroundColor: "#f1f5f9",
                border: "1px solid #e2e8f0",
                borderRadius: "20px",
                padding: "6px 14px",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = "var(--primary-light)";
                e.currentTarget.style.color = "var(--primary)";
                e.currentTarget.style.borderColor = "rgba(37, 99, 235, 0.2)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = "#f1f5f9";
                e.currentTarget.style.color = "#475569";
                e.currentTarget.style.borderColor = "#e2e8f0";
              }}
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Input Container */}
      <div style={{ display: "flex", gap: "10px", alignItems: "flex-end" }}>
        <textarea
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type e.g., 'Met Dr. Robert today to discuss Product X. Sentiment was positive.'"
          style={{
            flex: 1,
            borderRadius: "12px",
            border: "1.5px solid var(--border)",
            padding: "12px 16px",
            fontSize: "14px",
            fontFamily: "var(--font-family)",
            resize: "none",
            outline: "none",
            backgroundColor: "#ffffff",
            transition: "all 0.25s ease",
            lineHeight: "1.5",
          }}
          onFocus={(e) => {
            e.target.style.borderColor = "var(--primary)";
            e.target.style.boxShadow = "0 0 0 3px rgba(37, 99, 235, 0.15)";
          }}
          onBlur={(e) => {
            e.target.style.borderColor = "var(--border)";
            e.target.style.boxShadow = "none";
          }}
        />

        <button
          onClick={() => handleSend()}
          disabled={loading || !message.trim()}
          style={{
            height: "46px",
            width: "46px",
            minWidth: "46px",
            borderRadius: "12px",
            backgroundColor: !message.trim() || loading ? "#cbd5e1" : "var(--primary)",
            color: "#ffffff",
            border: "none",
            cursor: !message.trim() || loading ? "not-allowed" : "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
          onMouseOver={(e) => {
            if (message.trim() && !loading) {
              e.currentTarget.style.backgroundColor = "var(--primary-hover)";
              e.currentTarget.style.transform = "scale(1.05)";
            }
          }}
          onMouseOut={(e) => {
            if (message.trim() && !loading) {
              e.currentTarget.style.backgroundColor = "var(--primary)";
              e.currentTarget.style.transform = "none";
            }
          }}
        >
          {loading ? (
            <div
              className="spin"
              style={{
                width: "18px",
                height: "18px",
                border: "2px solid #ffffff",
                borderTopColor: "transparent",
                borderRadius: "50%",
              }}
            />
          ) : (
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}