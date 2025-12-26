import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">

      {/* Top Section */}
      <div className="footer-top">

        <div className="footer-column">
          <h3 className="footer-title">Airline Reservation System</h3>
          <p className="footer-text">
            A premium web platform for flight booking and airline management.
          </p>
        </div>

        <div className="footer-column">
          <h4 className="footer-heading">System</h4>
          <ul>
            <li>About</li>
            <li>Login</li>
            <li>Register</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4 className="footer-heading">Modules</h4>
          <ul>
            <li>Admin Dashboard</li>
            <li>Passenger Dashboard</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4 className="footer-heading">Support</h4>
          <ul>
            <li>Help</li>
            <li>FAQs</li>
            <li>Contact</li>
          </ul>
        </div>

      </div>

      {/* Middle Trust Section */}
      <div className="footer-middle">
        <span>Secure System</span>
        <span>Reliable Booking</span>
        <span>Role-Based Access</span>
        <span>Scalable Architecture</span>
      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        <p>© 2025 Airline Reservation System. All rights reserved.</p>
        <div className="footer-links">
          <span>Privacy</span>
          <span>Terms</span>
          <span>Accessibility</span>
        </div>
      </div>

    </footer>
  );
}

export default Footer;
