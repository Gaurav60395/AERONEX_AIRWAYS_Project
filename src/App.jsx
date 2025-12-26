import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./routes/ProtectedRoute";

import About from "./pages/About";

import Login from "./pages/Auth";
import Register from "./pages/SearchFlights";
import AdminDashboard from "./pages/admin/AdminDashboard";

import PassengerDashboard from "./pages/passenger/PassengerDashboard";

import Footer from "./components/Footer";
import SearchFlights from "./pages/SearchFlights";
import Auth from "./pages/Auth";

function App() {
  return(
  <div>
  <Navbar/>
 
    <Routes>
      <Route path="/" element={<About />}/>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/search" element={<SearchFlights/>}/>
      <Route path="/auth"  element={<Auth/>}/>
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/passenger/dashboard" element={<PassengerDashboard />} />
      <Route path="/admin/dashboard"   element={<AdminDashboard/>}/>
    </Routes>
    <Footer />
   </div>
  );
  
}

export default App;
