import { Link } from "react-router-dom";
import "../styles/home.css";

function Home() {
  return (
    <>
      {/* NAVBAR */}
      <nav className="cs-navbar">
        <div className="cs-logo">
          🛡️ <span>CyberShield</span>
        </div>

        <div className="cs-nav-actions">
          <Link to="/login" className="cs-btn cs-btn-outline">
            Login
          </Link>
          <Link to="/register" className="cs-btn cs-btn-primary">
            Register
          </Link>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="cs-hero">
        <div className="cs-hero-content">
          <h1>Cybersecurity Awareness & Protection Platform</h1>
          <p>
            CyberShield helps users understand cyber threats, recognize phishing
            attacks, and practice safe digital habits through interactive tools
            and secure authentication.
          </p>

          <div className="cs-hero-actions">
            <Link to="/register" className="cs-btn cs-btn-primary">
              Get Started
            </Link>
            <Link to="/login" className="cs-btn cs-btn-outline">
              Secure Login
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="cs-features">
        <h2>What CyberShield Offers</h2>

        <div className="cs-feature-grid">
          <div className="cs-feature-card">
            <h3>🎣 Phishing Awareness</h3>
            <p>
              Learn to identify phishing emails, fake websites, and social
              engineering attacks.
            </p>
          </div>

          <div className="cs-feature-card">
            <h3>🔐 Secure Authentication</h3>
            <p>
              User accounts are protected using hashed passwords and secure
              backend validation.
            </p>
          </div>

          <div className="cs-feature-card">
            <h3>🧪 Security Tools</h3>
            <p>
              Password strength analysis and URL safety checks for better cyber
              hygiene.
            </p>
          </div>

          <div className="cs-feature-card">
            <h3>🎓 Cyber Education</h3>
            <p>
              Simple explanations of common cyber attacks and prevention
              techniques.
            </p>
          </div>
        </div>
      </section>

      {/* WHY CYBERSHIELD */}
      <section className="cs-why">
        <h2>Why CyberShield?</h2>
        <p>
          Human error is one of the biggest causes of cyber attacks. CyberShield
          focuses on awareness and prevention — the first line of defense in
          cybersecurity.
        </p>
      </section>

      {/* FOOTER */}
      <footer className="cs-footer">
        <p>© 2025 CyberShield | Cybersecurity Awareness Platform</p>
      </footer>
    </>
  );
}

export default Home;
