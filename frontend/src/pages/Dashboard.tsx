import ChatPanel from "../components/ChatPanel";
import InteractionForm from "../components/InteractionForm";

export default function Dashboard() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        backgroundColor: "var(--background)",
      }}
    >
      {/* Enterprise CRM Header Navigation */}
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "14px 28px",
          backgroundColor: "#ffffff",
          borderBottom: "1px solid var(--border)",
          boxShadow: "var(--shadow-sm)",
          zIndex: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          {/* Stethoscope/Medical Logo */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "36px",
              height: "36px",
              borderRadius: "8px",
              backgroundColor: "var(--primary-light)",
              color: "var(--primary)",
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
            </svg>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div>
              <h1
                style={{
                  fontSize: "15px",
                  fontWeight: "700",
                  color: "var(--text)",
                  letterSpacing: "-0.025em",
                  margin: 0,
                }}
              >
                AI-First CRM HCP Module
              </h1>
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: "500",
                  color: "var(--text-muted)",
                }}
              >
                Life Sciences Interaction Portal
              </span>
            </div>
            {/* Status Badge */}
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "4px",
                fontSize: "11px",
                fontWeight: "600",
                color: "#047857",
                backgroundColor: "#d1fae5",
                padding: "3px 8px",
                borderRadius: "9999px",
                border: "1px solid rgba(16, 185, 129, 0.2)",
              }}
            >
              <span
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  backgroundColor: "#10b981",
                  display: "inline-block",
                }}
              />
              LangGraph Powered
            </span>
          </div>
        </div>

        {/* User profile pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: "6px 12px",
            borderRadius: "9999px",
            backgroundColor: "#f1f5f9",
            border: "1px solid #e2e8f0",
          }}
        >
          <div
            style={{
              width: "24px",
              height: "24px",
              borderRadius: "50%",
              backgroundColor: "var(--primary)",
              color: "#ffffff",
              fontSize: "11px",
              fontWeight: "600",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            SR
          </div>
          <span
            style={{
              fontSize: "12px",
              fontWeight: "600",
              color: "#475569",
            }}
          >
            Sarah Reed (Rep)
          </span>
        </div>
      </header>

      {/* Responsive layout container */}
      <main
        className="fade-in"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "24px",
          padding: "24px 28px",
          flex: 1,
          maxWidth: "1600px",
          width: "100%",
          margin: "0 auto",
        }}
      >
        <ChatPanel />
        <InteractionForm />
      </main>
    </div>
  );
}