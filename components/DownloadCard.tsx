"use client";

import { useState } from "react";

export function DownloadCard() {
  const [status, setStatus] = useState<"idle" | "loading" | "error" | "done">(
    "idle"
  );

  const download = async () => {
    try {
      setStatus("loading");
      const response = await fetch("/api/presentation");
      if (!response.ok) {
        throw new Error("Download failed");
      }
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "activity4-5-penetration-test.pptx";
      anchor.click();
      window.URL.revokeObjectURL(url);
      setStatus("done");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <div className="download-card">
      <div>
        <span className="tag">Download</span>
        <h3 style={{ margin: "12px 0 8px" }}>
          Activity 4 &amp; 5 Penetration Testing PPTX
        </h3>
        <p style={{ margin: 0, lineHeight: 1.6 }}>
          Export the full slide deck with detailed notes covering reconnaissance,
          scanning, exploitation, persistence, cleanup, reporting, remediation,
          and the five-service lab demonstration.
        </p>
      </div>
      <button
        className="button"
        onClick={download}
        disabled={status === "loading"}
      >
        {status === "loading"
          ? "Preparing..."
          : status === "done"
              ? "Downloaded"
              : status === "error"
                  ? "Retry Download"
                  : "Download PPTX"}
      </button>
    </div>
  );
}
