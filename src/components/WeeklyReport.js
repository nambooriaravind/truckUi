import { useState } from "react";
import { downloadWeeklyReport } from "../api/tripApi";

function WeeklyReport({ compact = false }) {
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [loading, setLoading] = useState(false);

  const download = async () => {
    if (!start || !end) {
      alert("Please select both start and end dates");
      return;
    }

    try {
      setLoading(true);

      const response = await downloadWeeklyReport(start, end);

      const blob = new Blob([response.data], {
        type: "application/pdf"
      });

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "weekly-report.pdf";
      link.click();

      window.URL.revokeObjectURL(url);
    } catch (err) {
      alert("Failed to download report");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        maxWidth: compact ? "380px" : "600px",
        padding: "10px",
        border: "1px solid #ddd",
        borderRadius: "6px"
      }}
    >
      <h4 style={{ marginBottom: "8px" }}>📄 Weekly Report</h4>

      <div style={{ marginBottom: "6px" }}>
        <label style={{ fontSize: "13px" }}>From</label>
        <input
          type="date"
          value={start}
          onChange={(e) => setStart(e.target.value)}
          style={{ width: "100%" }}
        />
      </div>

      <div style={{ marginBottom: "8px" }}>
        <label style={{ fontSize: "13px" }}>To</label>
        <input
          type="date"
          value={end}
          onChange={(e) => setEnd(e.target.value)}
          style={{ width: "100%" }}
        />
      </div>

      <button
        onClick={download}
        disabled={loading}
        style={{
          width: "100%",
          padding: "6px",
          fontSize: "14px",
          cursor: "pointer"
        }}
      >
        {loading ? "Downloading..." : "Download PDF"}
      </button>
    </div>
  );
}

export default WeeklyReport;
