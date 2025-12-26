import { useState } from "react";
import "../../styles/AdminDashboard.css";

function AdminDashboard() {
  // ========== STATE MANAGEMENT ==========
  const [activeSection, setActiveSection] = useState("profile");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // Table visibility states
  const [showFlightTable, setShowFlightTable] = useState(false);
  const [showAirportTable, setShowAirportTable] = useState(false);
  const [showAirplaneTable, setShowAirplaneTable] = useState(false);

  // Data states
  const [flights, setFlights] = useState([
    {
      flightNumber: "AX101",
      airplane: "Aeronex A320",
      source: "Delhi",
      destination: "Mumbai",
      status: "Scheduled",
      economyFare: 4500,
      businessFare: 9000,
      firstClassFare: 15000,
    },
  ]);

  const [airports, setAirports] = useState([]);
  const [airportForm, setAirportForm] = useState({
    code: "",
    name: "",
    city: ""
  });

  const bookings = [
    {
      id: "BK101",
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      flight: "AX101",
      route: "Delhi → Mumbai",
      class: "Economy",
      seats: 1,
      status: "Confirmed",
      date: "12 Sep 2025",
    },
    {
      id: "BK102",
      name: "Ananya Verma",
      email: "ananya@gmail.com",
      flight: "AX102",
      route: "Bangalore → Delhi",
      class: "Business",
      seats: 2,
      status: "Waiting",
      date: "13 Sep 2025",
    },
    {
      id: "BK103",
      name: "Rohit Mehta",
      email: "rohit@gmail.com",
      flight: "AX103",
      route: "Mumbai → Goa",
      class: "First",
      seats: 1,
      status: "Cancelled",
      date: "14 Sep 2025",
    },
  ];

  // ========== EVENT HANDLERS ==========
  const handleAirportChange = (e) => {
    setAirportForm({
      ...airportForm,
      [e.target.name]: e.target.value
    });
  };

  const handleAddAirport = (e) => {
    e.preventDefault();
    setAirports([...airports, airportForm]);
    setAirportForm({ code: "", name: "", city: "" });
    setShowAirportTable(true);
  };

  const handleAddFlight = (e) => {
    e.preventDefault();
    setShowFlightTable(true);
  };

  const handleAddAirplane = (e) => {
    e.preventDefault();
    setShowAirplaneTable(true);
  };

  // ========== REUSABLE COMPONENTS ==========
  const FormField = ({ label, type = "text", id, placeholder, name, value, onChange, required = false }) => (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      <input
        type={type}
        id={id}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
      />
    </div>
  );

  const SelectField = ({ label, id, options, required = false }) => (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      <select id={id} required={required}>
        {options.map((option, index) => (
          <option key={index}>{option}</option>
        ))}
      </select>
    </div>
  );

  // ========== SECTION COMPONENTS ==========
  const ProfileSection = () => (
    <section className="admin-section admin-profile-card">
      <img src="/images/passenger/user.png" alt="Admin" className="admin-avatar" />
      <h2>Admin Name</h2>
      <p>admin@aeronexairways.com</p>
      <span className="admin-badge">Administrator</span>
    </section>
  );

  const AirportsSection = () => (
    <section className="admin-section">
      <h2>Add New Airport</h2>
      <div className="admin-card">
        <form onSubmit={handleAddAirport} className="admin-form">
          <div className="form-group">
            <label>Airport Code</label>
            <input
              type="text"
              name="code"
              placeholder="DEL"
              value={airportForm.code}
              onChange={handleAirportChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Airport Name</label>
            <input
              type="text"
              name="name"
              placeholder="Indira Gandhi International Airport"
              value={airportForm.name}
              onChange={handleAirportChange}
              required
            />
          </div>
          <div className="form-group">
            <label>City</label>
            <input
              type="text"
              name="city"
              placeholder="Delhi"
              value={airportForm.city}
              onChange={handleAirportChange}
              required
            />
          </div>
          <button type="submit" className="primary-btn">Add Airport</button>
        </form>
      </div>

      {showAirportTable && (
        <div className="admin-card">
          <h3 className="admin-card-title">Available Airports</h3>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Name</th>
                <th>City</th>
              </tr>
            </thead>
            <tbody>
              {airports.map((airport, index) => (
                <tr key={index}>
                  <td>{airport.code}</td>
                  <td>{airport.name}</td>
                  <td>{airport.city}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );

  const AirplanesSection = () => (
    <section className="admin-section">
      <h2>Manage Airplanes</h2>
      <p>Add and manage airplane information</p>

      <form className="admin-form" onSubmit={handleAddAirplane}>
        <div className="form-row">
          <label>Airplane Name</label>
          <input type="text" placeholder="Enter airplane name" required />
        </div>
        <div className="form-row">
          <label>Registration Number</label>
          <input type="text" placeholder="e.g. DEMO123" required />
        </div>
        <div className="form-row">
          <label>Description</label>
          <input type="text" placeholder="Short description" />
        </div>
        <div className="form-row">
          <label>Total Seats</label>
          <input type="number" placeholder="Total seats" required />
        </div>
        <div className="form-row">
          <label>Economy Seats</label>
          <input type="number" required />
        </div>
        <div className="form-row">
          <label>Business Seats</label>
          <input type="number" required />
        </div>
        <div className="form-row">
          <label>First Class Seats</label>
          <input type="number" required />
        </div>
        <button className="admin-btn">Add Airplane</button>
      </form>

      <br /><br /><br /><br />

      {showAirplaneTable && (
        <div className="admin-table-wrapper">
          <h3>Available Airplanes</h3>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Airplane Name</th>
                <th>Registration No</th>
                <th>Description</th>
                <th>Total Seats</th>
                <th>Economy</th>
                <th>Business</th>
                <th>First Class</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Demo Airplane 1</td>
                <td>DEMO123</td>
                <td>Demo airplane description</td>
                <td>20</td>
                <td>10</td>
                <td>6</td>
                <td>4</td>
              </tr>
              <tr>
                <td>Fast Airplane</td>
                <td>FAST12345</td>
                <td>Fastest airplane</td>
                <td>20</td>
                <td>10</td>
                <td>6</td>
                <td>4</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </section>
  );

  const FlightsSection = () => (
    <section className="admin-section">
      <h2 className="section-title">Add New Flight</h2>
      <div className="admin-card">
        <form className="flight-form" onSubmit={handleAddFlight}>
          <div className="form-row">
            <FormField label="Flight Number:" id="flight-number" placeholder="Flight Number" />
            <FormField label="Airplane Name" id="airplane-name" placeholder="Airplane Name" />
            <SelectField 
              label="Airplane Status" 
              id="airplane-status" 
              options={["Scheduled", "Delayed", "Cancelled"]} 
            />
          </div>

          <div className="form-row">
            <FormField label="Source Airport" id="source-airport" placeholder="Source Airport" />
            <FormField label="Destination Airport" id="destination-airport" placeholder="Destination Airport" />
            <FormField label="Departure Date" id="departure-date" type="date" />
          </div>

          <div className="form-row">
            <FormField label="Departure Time" id="departure-time" type="time" />
            <FormField label="Arrival Date" id="arrival-date" type="date" />
            <FormField label="Arrival Time" id="arrival-time" type="time" />
          </div>

          <div className="form-row">
            <FormField label="Economy Seats" id="economy-seats" type="number" placeholder="Economy Seats" />
            <FormField label="Business Seats" id="business-seats" type="number" placeholder="Business Seats" />
            <FormField label="First Class Seats" id="first-class-seats" type="number" placeholder="First Class Seats" />
          </div>

          <div className="form-row">
            <FormField label="Economy Fare" id="economy-fare" type="number" placeholder="Economy Fare" />
            <FormField label="Business Fare" id="business-fare" type="number" placeholder="Business Fare" />
            <FormField label="First Class Fare" id="first-class-fare" type="number" placeholder="First Class Fare" />
          </div>

          <div className="form-action">
            <button type="submit" className="primary-btn">Add Flight</button>
          </div>
        </form>
      </div>

      <br /><br />

      {showFlightTable && (
        <div className="admin-card">
          <h3 className="card-title">Available Flights</h3>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Flight No</th>
                <th>Airplane</th>
                <th>Source</th>
                <th>Destination</th>
                <th>Status</th>
                <th>Economy Fare</th>
                <th>Business Fare</th>
                <th>First Class Fare</th>
              </tr>
            </thead>
            <tbody>
              {flights.map((flight, index) => (
                <tr key={index}>
                  <td>{flight.flightNumber}</td>
                  <td>{flight.airplane}</td>
                  <td>{flight.source}</td>
                  <td>{flight.destination}</td>
                  <td>{flight.status}</td>
                  <td>₹{flight.economyFare}</td>
                  <td>₹{flight.businessFare}</td>
                  <td>₹{flight.firstClassFare}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );

  const BookingsSection = () => (
    <section className="admin-section">
      <h2 className="section-title">All Flight Bookings</h2>
      <p className="section-subtitle">Monitor passenger reservations and booking status</p>

      <div className="booking-summary">
        {[
          { title: "Total Bookings", value: 3 },
          { title: "Confirmed", value: 1 },
          { title: "Waiting", value: 1 },
          { title: "Cancelled", value: 1 }
        ].map((stat, index) => (
          <div className="summary-card" key={index}>
            <h4>{stat.title}</h4>
            <span>{stat.value}</span>
          </div>
        ))}
      </div>

      <div className="admin-card">
        <h3 className="card-title">Booking Details</h3>
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Passenger</th>
                <th>Email</th>
                <th>Flight</th>
                <th>Route</th>
                <th>Class</th>
                <th>Seats</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td>{b.id}</td>
                  <td>{b.name}</td>
                  <td>{b.email}</td>
                  <td>{b.flight}</td>
                  <td>{b.route}</td>
                  <td>{b.class}</td>
                  <td>{b.seats}</td>
                  <td>
                    <span className={`status-badge ${b.status.toLowerCase()}`}>
                      {b.status}
                    </span>
                  </td>
                  <td>{b.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );

  // ========== SECTION RENDERER ==========
  const renderSection = () => {
    const sections = {
      profile: <ProfileSection />,
      airports: <AirportsSection />,
      airplanes: <AirplanesSection />,
      flights: <FlightsSection />,
      bookings: <BookingsSection />
    };
    return sections[activeSection];
  };

  // ========== MAIN RENDER ==========
  return (
    <div className="admin-dashboard">
      {/* SIDEBAR */}
      {isSidebarOpen && (
        <aside className="admin-sidebar">
          <nav className="sidebar-nav">
            {[
              { id: "profile", icon: "👤", label: "Admin Profile" },
              { id: "airports", icon: "🏢", label: "Manage Airports" },
              { id: "airplanes", icon: "✈️", label: "Manage Airplanes" },
              { id: "flights", icon: "🛫", label: "Manage Flights" },
              { id: "bookings", icon: "📋", label: "View Bookings" }
            ].map((item) => (
              <button key={item.id} onClick={() => setActiveSection(item.id)}>
                {item.icon} {item.label}
              </button>
            ))}
          </nav>
        </aside>
      )}

      {/* MAIN CONTENT */}
      <main className={`admin-content ${isSidebarOpen ? 'sidebar-open' : ''}`}>
        <button
          className="admin-toggle-btn"
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        >
          ☰ Admin Panel
        </button>

        {renderSection()}
      </main>
    </div>
  );
}

export default AdminDashboard;