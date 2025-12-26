import { useState } from "react";

import "../../styles/PassengerDashboard.css";

function PassengerDashboard() {
  // Sidebar states
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("profile");
  
  // Wallet states
  const [walletBalance, setWalletBalance] = useState(2500);
  const [isAddingMoney, setIsAddingMoney] = useState(false);
  const [addAmount, setAddAmount] = useState("");

  const [transactions, setTransactions] = useState([
    { type: "Credit", amount: 2500, date: "Initial Balance" }
  ]);

  // Profile states
  const [isEditingProfile, setIsEditingProfile] = useState(true);

  const [profileData, setProfileData] = useState({
    fullName: "",
    email: "",
    phone: "",
    dob: "",
    gender: "",
    passportNumber: "",
    nationality: "",
    passportExpiry: "",
    emergencyContact: "",
    frequentFlyer: "",
    seatPreference: "",
    mealPreference: "",
    assistance: ""
  });

  const handleProfileChange = (e) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value
    });
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    setIsEditingProfile(false);
  };

  const handleAddMoneyConfirm = () => {
    if (!addAmount || addAmount <= 0) return;

    const amount = Number(addAmount);

    setWalletBalance(walletBalance + amount);

    setTransactions([
      {
        type: "Credit",
        amount,
        date: new Date().toLocaleString()
      },
      ...transactions
    ]);

    setAddAmount("");
    setIsAddingMoney(false);
  };

  // ========== SECTION COMPONENTS ==========
  const ProfileSection = () => (
    <>
      {isEditingProfile && (
        <form className="profile-form" onSubmit={handleProfileSubmit}>
          <h2>Personal Information</h2>

          <input
            name="fullName"
            placeholder="Full Name"
            value={profileData.fullName}
            onChange={handleProfileChange}
            required
          />

          <input
            name="email"
            placeholder="Email"
            value={profileData.email}
            onChange={handleProfileChange}
            required
          />

          <input
            name="phone"
            placeholder="Phone Number"
            value={profileData.phone}
            onChange={handleProfileChange}
            required
          />

          <input
            type="date"
            name="dob"
            value={profileData.dob}
            onChange={handleProfileChange}
            required
          />

          <select
            name="gender"
            value={profileData.gender}
            onChange={handleProfileChange}
            required
          >
            <option value="">Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          <input
            name="passportNumber"
            placeholder="Passport Number"
            value={profileData.passportNumber}
            onChange={handleProfileChange}
            required
          />

          <input
            name="nationality"
            placeholder="Nationality"
            value={profileData.nationality}
            onChange={handleProfileChange}
            required
          />

          <input
            type="date"
            name="passportExpiry"
            value={profileData.passportExpiry}
            onChange={handleProfileChange}
            required
          />

          <input
            name="emergencyContact"
            placeholder="Emergency Contact"
            value={profileData.emergencyContact}
            onChange={handleProfileChange}
            required
          />

          <select
            name="seatPreference"
            value={profileData.seatPreference}
            onChange={handleProfileChange}
            required
          >
            <option value="">Seat Preference</option>
            <option>Window</option>
            <option>Aisle</option>
            <option>Middle</option>
          </select>

          <select
            name="mealPreference"
            value={profileData.mealPreference}
            onChange={handleProfileChange}
            required
          >
            <option value="">Meal Preference</option>
            <option>Vegetarian</option>
            <option>Vegan</option>
            <option>Halal</option>
          </select>

          <input
            name="assistance"
            placeholder="Special Assistance (if any)"
            value={profileData.assistance}
            onChange={handleProfileChange}
          />

          <button type="submit" className="primary-btn">
            Save Profile
          </button>
        </form>
      )}

      {!isEditingProfile && (
        <div className="profile-card">
          <img src="/images/passenger/user.png" alt="Passenger" className="passenger-avatar" />

          <h2>Passenger Profile</h2>

          <p><strong>Name:</strong> {profileData.fullName}</p>
          <p><strong>Email:</strong> {profileData.email}</p>
          <p><strong>Phone:</strong> {profileData.phone}</p>
          <p><strong>Gender:</strong> {profileData.gender}</p>
          <p><strong>Nationality:</strong> {profileData.nationality}</p>
          <p><strong>Passport No:</strong> {profileData.passportNumber}</p>
          <p><strong>Seat Preference:</strong> {profileData.seatPreference}</p>
          <p><strong>Meal Preference:</strong> {profileData.mealPreference}</p>

          <button
            className="secondary-btn"
            onClick={() => setIsEditingProfile(true)}
          >
            Edit Profile
          </button>
        </div>
      )}
    </>
  );

  const WalletSection = () => (
    <section className="dashboard-section">
      <h2>Wallet</h2>

      <div className="wallet-card">
        {!isAddingMoney ? (
          <>
            {/* BALANCE VIEW */}
            <div className="wallet-info">
              <p className="wallet-label">Available Balance</p>
              <h3 className="wallet-amount">₹{walletBalance}</h3>
            </div>

            <button
              className="wallet-btn"
              onClick={() => setIsAddingMoney(true)}
            >
              Add Money
            </button>
          </>
        ) : (
          <>
            {/* ADD MONEY VIEW */}
            <h4>Add Money</h4>

            <div className="wallet-presets">
              {[500, 1000, 2000, 5000].map((amt) => (
                <button
                className="wallet-btn"
                  key={amt}
                  onClick={() => setAddAmount(amt)}
                >
                  ₹{amt}
                </button>
              ))}
            </div>

            <input
              className="wallet-input"
              type="number"
              placeholder="Enter custom amount"
              value={addAmount}
              onChange={(e) => setAddAmount(e.target.value)}
            />

            <div className="wallet-actions">
              <button
                className="primary-btn"
                onClick={handleAddMoneyConfirm}
              >
                Confirm
              </button>

              <button
                className="primary-btn"
                onClick={() => setIsAddingMoney(false)}
              >
                Cancel
              </button>
            </div>
          </>
        )}
      </div>

      {/* TRANSACTION HISTORY */}
      <div className="wallet-history">
        <h3>Transaction History</h3>

        <table className="wallet-table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Amount</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {transactions.map((tx, index) => (
              <tr key={index}>
                <td>{tx.type}</td>
                <td>₹{tx.amount}</td>
                <td>{tx.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );

  const BookingsSection = () => (
    <section id="bookings" className="dashboard-section">
      <h2 className="section-title">My Bookings</h2>

      <div className="booking-list">
        {/* Booking Card 1 */}
        <div className="booking-card">
          <div>
            <h4 className="booking-route">Delhi → Mumbai</h4>
            <p className="booking-info">Flight: AER-201 | Economy</p>
            <p className="booking-info">Date: 20 Aug 2025</p>
          </div>
          <span className="booking-status confirmed">Confirmed</span>
        </div>

        {/* Booking Card 2 */}
        <div className="booking-card">
          <div>
            <h4 className="booking-route">Bangalore → Goa</h4>
            <p className="booking-info">Flight: AER-312 | Business</p>
            <p className="booking-info">Date: 05 Sep 2025</p>
          </div>
          <span className="booking-status waiting">Waiting</span>
        </div>

        {/* Booking Card 3 */}
        <div className="booking-card">
          <div>
            <h4 className="booking-route">Hyderabad → Chennai</h4>
            <p className="booking-info">Flight: AER-118 | Economy</p>
            <p className="booking-info">Date: 12 Jul 2025</p>
          </div>
          <span className="booking-status cancelled">Cancelled</span>
        </div>
      </div>
    </section>
  );

  const QuickActionsSection = () => (
    <section id="actions" className="dashboard-section">
      <h2 className="section-title">Quick Actions</h2>

      <div className="actions-grid">
        {/* Search Flights */}
        <div className="action-card">
          <h4 className="action-title">Search Flights</h4>
          <p className="action-text">
            Find available flights by selecting route, date, and class.
          </p>
          <a href="/search" className="action-btn">
            Search Now
          </a>
        </div>

        {/* Download Ticket (Placeholder) */}
        <div className="action-card">
          <h4 className="action-title">Download Ticket</h4>
          <p className="action-text">
            Download your confirmed flight tickets instantly.
          </p>
          <button className="action-btn disabled">
            Coming Soon
          </button>
        </div>
      </div>
    </section>
  );

  const ReviewsSection = () => (
    <section id="reviews" className="dashboard-section">
      <h2 className="section-title">Passenger Reviews</h2>

      <div className="reviews-grid">
        {/* Review Card 1 */}
        <div className="review-card">
          <p className="review-text">
            "The booking experience was smooth and the flight was very comfortable."
          </p>
          <span className="review-author">— Rahul Sharma</span>
        </div>

        {/* Review Card 2 */}
        <div className="review-card">
          <p className="review-text">
            "Wallet feature makes ticket booking quick and hassle-free."
          </p>
          <span className="review-author">— Ananya Verma</span>
        </div>

        {/* Review Card 3 */}
        <div className="review-card">
          <p className="review-text">
            "Clean interface and easy navigation. Feels like a premium airline app."
          </p>
          <span className="review-author">— Mohit Kapoor</span>
        </div>
      </div>
    </section>
  );

  // ========== SECTION RENDERER ==========
  const renderSection = () => {
    const sections = {
      profile: <ProfileSection />,
      wallet: <WalletSection />,
      bookings: <BookingsSection />,
      actions: <QuickActionsSection />,
      reviews: <ReviewsSection />
    };
    return sections[activeSection];
  };

  return (
    <div className="passenger-dashboard">
      {/* SIDEBAR */}
      {isSidebarOpen && (
        <aside className="dashboard-sidebar">
          <h3 className="sidebar-title">Passenger Panel</h3>

          <nav className="sidebar-nav">
            {[
              { id: "profile", icon: "👤", label: "Passenger Profile" },
              { id: "wallet", icon: "💼", label: "Wallet" },
              { id: "bookings", icon: "🎫", label: "My Bookings" },
              { id: "actions", icon: "⚡", label: "Quick Actions" },
              { id: "reviews", icon: "⭐", label: "Reviews" }
            ].map((item) => (
              <button key={item.id} onClick={() => setActiveSection(item.id)}>
                {item.icon} {item.label}
              </button>
            ))}
          </nav>
        </aside>
      )}

      {/* MAIN CONTENT */}
      <main className={`dashboard-content ${isSidebarOpen ? 'sidebar-open' : ''}`}>
        <button
          className="passenger-toggle-btn"
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        >
          ☰ Passenger Panel
        </button>

        {renderSection()}
      </main>
    </div>
  );
}

export default PassengerDashboard;