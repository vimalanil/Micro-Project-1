import "../styles/auth.css";

function CyberAwareness() {
  return (
    <div className="dashboard">
      <h2>Cybersecurity Awareness</h2>

      <h4>🚨 Common Cyber Attacks</h4>
      <ul>
        <li>Phishing</li>
        <li>Password Attacks</li>
        <li>Malware</li>
        <li>Social Engineering</li>
      </ul>

      <h4>🛡️ Best Practices</h4>
      <ul>
        <li>Use strong passwords</li>
        <li>Enable two-factor authentication</li>
        <li>Do not click unknown links</li>
        <li>Keep software updated</li>
      </ul>

      <p>
        Awareness is the first line of defense against cyber attacks.
      </p>
    </div>
  );
}

export default CyberAwareness;
