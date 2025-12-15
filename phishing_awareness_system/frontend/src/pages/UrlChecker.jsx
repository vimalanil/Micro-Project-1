import { useState } from "react";
import "../styles/auth.css";

function UrlChecker() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState("");

  const checkUrl = () => {
    if (!url.startsWith("https://")) {
      setResult("⚠️ Unsafe: URL does not use HTTPS");
    } else if (url.length > 75) {
      setResult("⚠️ Suspicious: URL is unusually long");
    } else if (/login|verify|secure|update/.test(url.toLowerCase())) {
      setResult("⚠️ Warning: Contains phishing keywords");
    } else {
      setResult("✅ Looks safe (basic check)");
    }
  };

  return (
    <div className="dashboard">
      <h2>URL Safety Checker</h2>
      <p>Basic rule-based phishing URL detection.</p>

      <input
        placeholder="Enter website URL"
        onChange={e => setUrl(e.target.value)}
      />

      <button onClick={checkUrl} style={{ marginTop: "10px" }}>
        Check URL
      </button>

      {result && <h3>{result}</h3>}
    </div>
  );
}

export default UrlChecker;
