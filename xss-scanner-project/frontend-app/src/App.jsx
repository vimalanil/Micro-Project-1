import { useState } from "react";

function App() {
  const [url, setUrl] = useState("");
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const startScan = async () => {
    setError("");
    if (!url) {
      setError("Enter a URL to scan");
      return;
    }
    setLoading(true);
    setReport(null);

    try {
      const res = await fetch("http://127.0.0.1:5000/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url })
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Scan failed");
      }

      const data = await res.json();
      setReport(data);
    } catch (err) {
      setError("Scan error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const downloadReport = async () => {
    if (!report) return;
    try {
      const res = await fetch("http://127.0.0.1:5000/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ report })
      });
      const blob = await res.blob();
      const urlBlob = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = urlBlob;
      a.download = `xss_report_${Date.now()}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(urlBlob);
    } catch (err) {
      setError("Report download failed: " + err.message);
    }
  };

  const exportCSV = () => {
    if (!report || !report.vulnerabilities || report.vulnerabilities.length === 0) {
      setError("No vulnerabilities to export");
      return;
    }
    const rows = [["page", "tested_url", "payload", "snippet"]];
    report.vulnerabilities.forEach(v => {
      rows.push([
        v.page || "",
        v.tested_url || "",
        v.payload || "",
        (v.snippet || "").replace(/\n/g, " ")
      ]);
    });
    const csv = rows.map(r => r.map(c => `"${String(c).replace(/"/g,'""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const href = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = href;
    a.download = `xss_vulns_${Date.now()}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(href);
  };

  return (
    <div style={{ padding: 24, fontFamily: "Arial, sans-serif" }}>
      <h1>🔍 XSS Scanner — React UI</h1>
      <div>
        <input
          type="text"
          placeholder="Enter URL to scan"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          style={{ width: 400, padding: 8 }}
        />
        <button onClick={startScan} style={{ marginLeft: 10, padding: "8px 12px" }}>Scan</button>
        <button onClick={downloadReport} style={{ marginLeft: 8, padding: "8px 12px" }} disabled={!report}>Download JSON</button>
        <button onClick={exportCSV} style={{ marginLeft: 8, padding: "8px 12px" }} disabled={!report || !report.vulnerabilities}>Export CSV</button>
      </div>

      <div style={{ marginTop: 16 }}>
        {loading && <div>Scanning... ⏳</div>}
        {error && <div style={{ color: "red" }}>{error}</div>}

        {report && (
          <div style={{ marginTop: 16 }}>
            <h3>Report — target: {report.target}</h3>
            <div>Timestamp: {report.timestamp} — Elapsed: {report.elapsed_seconds}s</div>
            <h4 style={{ marginTop: 12 }}>Vulnerabilities ({report.vulnerabilities.length})</h4>
            {report.vulnerabilities.length === 0 && <div>No vulnerabilities found.</div>}
            {report.vulnerabilities.length > 0 && (
              <table border="1" cellPadding="6" style={{ borderCollapse: "collapse", marginTop: 8 }}>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Page</th>
                    <th>Tested URL</th>
                    <th>Payload</th>
                    <th>Snippet</th>
                  </tr>
                </thead>
                <tbody>
                  {report.vulnerabilities.map((v, i) => (
                    <tr key={i}>
                      <td>{i + 1}</td>
                      <td style={{ maxWidth: 200 }}>{v.page}</td>
                      <td style={{ maxWidth: 300, wordBreak: "break-word" }}>{v.tested_url}</td>
                      <td style={{ maxWidth: 300, wordBreak: "break-word" }}>{v.payload}</td>
                      <td style={{ maxWidth: 400 }}>{v.snippet ? v.snippet.substring(0, 250) : ""}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
