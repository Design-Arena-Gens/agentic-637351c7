import { SlideDeck } from "@/components/SlideDeck";
import { DownloadCard } from "@/components/DownloadCard";
import { slides } from "@/data/slides";

export default function Page() {
  return (
    <main className="app-shell">
      <header style={{ marginBottom: "32px" }}>
        <span className="tag">Activity 4 &amp; 5</span>
        <h1 style={{ fontSize: "2.75rem", marginBottom: "12px" }}>
          Penetration Testing Masterclass
        </h1>
        <p style={{ maxWidth: "720px", margin: 0, lineHeight: 1.8 }}>
          Full-spectrum penetration testing engagement executed from Kali Linux
          against Ubuntu Server 22.04 services. The deck packages methodology,
          tooling, commands, and remediation paths aligned to the seven-step
          offensive security lifecycle and the five target services deployed in
          lab. Use the downloadable PPTX during the live demonstration video to
          reinforce narration, annotate findings, and drive remediation
          commitments.
        </p>
      </header>

      <DownloadCard />

      <section style={{ marginTop: "32px" }}>
        <SlideDeck slides={slides} />
      </section>
    </main>
  );
}
