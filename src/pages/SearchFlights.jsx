import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/SearchFlights.css";

function SearchFlights() {
  const navigate = useNavigate();

  /* =========================
     FORM STATE
  ========================= */
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [travelClass, setTravelClass] = useState("Economy");

  /* =========================
     SEARCH RESULT STATE
  ========================= */
  const [showResults, setShowResults] = useState(false);

  /* MOCK DATA (later comes from backend) */
  const [flights] = useState([
    {
      flightNumber: "AER-101",
      airplaneName: "Boeing 737",
      status: "Scheduled",
      source: "Delhi",
      destination: "Mumbai",
      departureDate: "2025-02-20",
      departureTime: "10:30",
      arrivalDate: "2025-02-20",
      arrivalTime: "12:45",
      economySeats: 12,
      businessSeats: 6,
      firstClassSeats: 2,
      economyFare: 5500,
      businessFare: 9800,
      firstClassFare: 14500
    }
  ]);

  /* =========================
     HANDLERS
  ========================= */

  const handleSearch = () => {
    // basic validation
    if (!from || !to || !date) {
      alert("Please fill all search fields");
      return;
    }
    setShowResults(true);
  };

  const handleBook = () => {
    const role = localStorage.getItem("role");

    if (!role) {
      navigate("/auth");
    } else {
      alert("Proceed to booking (will be handled later)");
    }
  };

  return (
    <div className="search-container">
      <h1 className="search-title">Search Flights</h1>

      {/* =========================
          SEARCH FORM
      ========================= */}
      <div className="search-card">
        <div className="search-row">
          <label>From</label>
          <input
            type="text"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            placeholder="Departure City"
          />
        </div>

        <div className="search-row">
          <label>To</label>
          <input
            type="text"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            placeholder="Destination City"
          />
        </div>

        <div className="search-row">
          <label>Departure Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div className="search-row">
          <label>Class</label>
          <select
            value={travelClass}
            onChange={(e) => setTravelClass(e.target.value)}
          >
            <option>Economy</option>
            <option>Business</option>
            <option>First Class</option>
          </select>
        </div>

        <button className="search-btn" onClick={handleSearch}>
          Search Available Flights
        </button>
      </div>

      {/* =========================
          SEARCH RESULTS TABLE
      ========================= */}
      {showResults && (
        <div className="results-section">
          <h2 className="results-title">Available Flights</h2>

          <table className="results-table">
            <thead>
              <tr>
                <th>Flight No</th>
                <th>Airplane</th>
                <th>Status</th>
                <th>Source</th>
                <th>Destination</th>
                <th>Dep Date</th>
                <th>Dep Time</th>
                <th>Arr Date</th>
                <th>Arr Time</th>
                <th>Eco Seats</th>
                <th>Bus Seats</th>
                <th>First Seats</th>
                <th>Eco Fare</th>
                <th>Bus Fare</th>
                <th>First Fare</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {flights.map((flight, index) => (
                <tr key={index}>
                  <td>{flight.flightNumber}</td>
                  <td>{flight.airplaneName}</td>
                  <td>{flight.status}</td>
                  <td>{flight.source}</td>
                  <td>{flight.destination}</td>
                  <td>{flight.departureDate}</td>
                  <td>{flight.departureTime}</td>
                  <td>{flight.arrivalDate}</td>
                  <td>{flight.arrivalTime}</td>
                  <td>{flight.economySeats}</td>
                  <td>{flight.businessSeats}</td>
                  <td>{flight.firstClassSeats}</td>
                  <td>₹{flight.economyFare}</td>
                  <td>₹{flight.businessFare}</td>
                  <td>₹{flight.firstClassFare}</td>
                  <td>
                    <button className="book-btn" onClick={handleBook}>
                      Book
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default SearchFlights;
