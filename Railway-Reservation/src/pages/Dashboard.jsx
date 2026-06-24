import React from "react";
import "./Dashboard.css";
import heroTrain from "../assets/dashboard-train.png";
import sideTrain from "../assets/sidebar-train.png";

const Dashboard = () => {
  return (
    <div className="dashboard-container">

      {/* Sidebar */}
      <div className="sidebar">
        <div className="logo">
          🚆 Railway Reservation
        </div>

        <ul className="menu">
          <li><a href="/">🏠 Dashboard</a></li>
          <li><a href="/mybook">🎫 My Bookings</a></li>
          <li><a href="/bookticket">Book Ticket</a></li>
          <li><a href="/profile">👤 Profile</a></li>
          <li><a href="/">🔍 Search Trains</a></li>
          <li><a href="/login">🚪 Login</a></li>
        </ul>

        <div className="sidebar-card">
          <h3>Book Tickets Easily</h3>
          <p>Travel with comfort and convenience.</p>
          <img src={sideTrain} alt="train" />
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">

        <div className="topbar">
            <h2 className="welcome-text">
              🚆 Welcome to Indian Railway, Wish You a Happy Journey
            </h2>

            <h3 className="quote-text">
              ✨ Travel is the only thing you buy that makes you richer ✨
            </h3>
          </div>

        {/* Hero Section */}
        <div className="hero">
          <img src={heroTrain} alt="train" />
          <div className="hero-text">
            <h1>Book Your Journey</h1>
            <p>Travel Safe, Easy & Comfortable</p>
          </div>
        </div>

       

        {/* Search Train */}
        <div className="search-box">
          <h2 className="search-title">Search Trains</h2>

          <div className="search-form">
            <input type="text" placeholder="From" />
            <input type="text" placeholder="To" />
            <input type="date" />
            <button>Search Train</button>
          </div>
          <div className="search-form">
            <input type="text" placeholder="Train Name" />
            <input type="text" placeholder="Train Number" />
            <button>Search Train</button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;