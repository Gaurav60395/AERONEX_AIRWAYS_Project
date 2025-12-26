import "../styles/About.css";

function About() {
  return (
    <div className="about-container">

      {/* =========================
          HERO SECTION
      ========================= */}
      <div className="about-hero">
        <img
          src="/images/about-hero.png"
          alt="Luxury Airline Experience"
          className="about-hero-image"
        />

        <div className="about-hero-overlay">
          <h1 className="about-hero-title">AERONEX AIRWAYS</h1>
          <p className="about-hero-subtitle">
            Crafting premium air journeys with uncompromising standards of safety
            and comfort.
          </p>
        </div>
      </div>

      {/* =========================
          CONTENT SECTION
      ========================= */}
      <div className="about-content">

        {/* =========================
            WHO WE ARE CARD
        ========================= */}
        <div className="about-card">

          <div className="card-image-grid">
            <img src="/images/about/who1.jpg" alt="Airline view 1" />
            <img src="/images/about/who2.jpg" alt="Airline view 2" />
            <img src="/images/about/who3.jpg" alt="Airline view 3" />
          </div>

          <div className="about-card-body">
            <h2 className="about-card-title">Who We Are</h2>

            <p className="about-card-text">
             Aeronex Airways is a modern airline services platform built to support efficient flight operations, seamless ticket booking,
              and reliable passenger management. Designed with a strong focus on operational accuracy, security, and user experience, 
              the system integrates core airline functionalities into a single, streamlined solution. By combining robust backend architecture 
              with an intuitive user interface, Aeronex Airways delivers a dependable and premium travel experience while maintaining transparency, 
              performance, and scalability across all airline operations.
            </p>

            <p className="about-card-text">
              The system is built to provide a premium airline experience while
              ensuring reliability, transparency, and ease of use.
            </p>
          </div>
        </div>

        {/* =========================
            USER ROLES
        ========================= */}
        <div className="about-roles">

          <div className="about-role-card">
            <h3 className="about-role-title">Administrator</h3>
            <ul className="about-role-list">
              <li>Manage airports and airplanes</li>
              <li>Create and schedule flights</li>
              <li>Set ticket prices for all classes</li>
              <li>Monitor bookings and flight status</li>
            </ul>
          </div>

          <div className="about-role-card">
            <h3 className="about-role-title">Passenger</h3>
            <ul className="about-role-list">
              <li>Search and view available flights</li>
              <li>Book tickets using wallet balance</li>
              <li>Track booking and seat status</li>
              <li>Download confirmed tickets</li>
            </ul>
          </div>

        </div>

        {/* =========================
            KEY FEATURES
        ========================= */}
        <div className="about-features">

          <div className="about-card">

            <div className="card-image-grid">
              <img src="/images/about/fe1.jpg" alt="Booking system feature" />
              <img src="/images/about/fe2.jpg" alt="Seat availability feature" />
              <img src="/images/about/fe3.jpg" alt="Flight management feature" />
            </div>

            <h2 className="about-card-title">Key Features</h2>

            <ul className="about-card-list" id="card-special-feature">
              <li>Flight search with source, destination, and time filters</li>
              <li>Real-time seat availability and waiting list management</li>
              <li>Wallet-based ticket booking system</li>
              <li>Automatic confirmation from waiting list on cancellation</li>
              <li>Admin-controlled flight scheduling and status updates</li>
              <li>Secure role-based access for Admin and Passenger</li>
            </ul>

          </div>
        </div>

      </div>
    </div>
  );
}

export default About;
