// import React from "react";
// import "./Dashboard.css";
// import heroTrain from "../assets/dashboard-train.png";
// import sideTrain from "../assets/sidebar-train.png";

// const Dashboard = () => {
//   return (
//     <div className="dashboard-container">

//       {/* Sidebar */}
//       <div className="sidebar">
//         <div className="logo">
//           🚆 Railway Reservation
//         </div>

//         <ul className="menu">
//           <li><a href="/">🏠 Dashboard</a></li>
//           <li><a href="/mybook">🎫 My Bookings</a></li>
//           <li><a href="/bookticket">Book Ticket</a></li>
//           <li><a href="/profile">👤 Profile</a></li>
//           <li><a href="/">🔍 Search Trains</a></li>
//           <li><a href="/login">🚪 Login</a></li>
//         </ul>

//         <div className="sidebar-card">
//           <h3>Book Tickets Easily</h3>
//           <p>Travel with comfort and convenience.</p>
//           <img src={sideTrain} alt="train" />
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="main-content">

//         <div className="topbar">
//             <h2 className="welcome-text">
//               🚆 Welcome to Indian Railway, Wish You a Happy Journey
//             </h2>

//             <h3 className="quote-text">
//               ✨ Travel is the only thing you buy that makes you richer ✨
//             </h3>
//           </div>

//         {/* Hero Section */}
//         <div className="hero">
//           <img src={heroTrain} alt="train" />
//           <div className="hero-text">
//             <h1>Book Your Journey</h1>
//             <p>Travel Safe, Easy & Comfortable</p>
//           </div>
//         </div>



//         {/* Search Train */}
//         <div className="search-box">
//           <h2 className="search-title">Search Trains</h2>

//           <div className="search-form">
//             <input type="text" placeholder="From" />
//             <input type="text" placeholder="To" />
//             <input type="date" />
//             <button>Search Train</button>
//           </div>
//           <div className="search-form">
//             <input type="text" placeholder="Train Name" />
//             <input type="text" placeholder="Train Number" />
//             <button>Search Train</button>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default Dashboard;





// import React, { useEffect,useState } from 'react';
// import Navbar from '../components/Navbar';
// import { useLocation } from 'react-router-dom';
//  import { Link } from 'react-router-dom';
// import "./Dashboard.css";
// import heroTrain from "../assets/dashboard-train.png";


// import Bookticket from './Bookticket';
// import Mybooking from './Mybooking';
// import Login from './Login';
// import Profile from './Profile';

// const Dashboard=()=>{
//   const { hash } = useLocation();
//   const[activeSection,setActiveSection] = useState('hero');
//   useEffect(() => {
//     if(hash){
//       const timer = setTimeout(() => {
//         const id = hash.replace("#", "");
//         const element = document.getElementById(id);
//         if (element) {
//           element.scrollIntoView({ behavior: "smooth" });
//         }
//       }, 50);

//       return () => clearTimeout(timer);
//     }
//   }, [hash]);

//   useEffect(()=>{
//     const handleScrollSpy = () =>{
//       const section =['hero','search','bookticket','mybook','profile','login'];
//       const scrollConatainer= document.querySelector('.main-content');
//       if (!scrollConatainer) return;
//       const scrollPosition = scrollConatiner.scrollTop+150;
//       for(const sectionId of section){
//         const element = document.getElementById(sectionId);
//         if(element){
//           const topOffset = element.offsetTop;
//           const elementHeight = element.offsetHeight;

//           if(scrollPosition>=topOffset && scrollPosition<(topOffset+elementHeight)){
//             setActiveSection(sectionId);
//             break;
//           }
//         }
//       }
//     };
//     const mainContentArea = document.querySelector('.main-content');
//     if (mainContentArea) {
//       mainContentArea.addEventListener('scroll',handleScrollSpy);
//       handleScrollSpy();
//       return() =>{
//         if (mainContentArea){
//           mainContentArea.removeEventListener('scroll', handleScrollSpy);
//         }
//       };
//     }
//   },[])

//   return (
//     <div className="dashboard-container">
//       <Navbar />
//       <div className="sidebar" style={{ marginTop: "70px" }}> {/* Added margin to clear fixed navbar */}
//         <div className="logo">🚆 Railway Reservation</div>
//         <ul className="menu">
//           <li><Link to="/#hero" className="menu-link">🏠 Dashboard</Link></li>
//           <li><Link to="/#mybook" className="menu-link">🎫 My Bookings</Link></li>
//           <li><Link to="/#bookticket" className="menu-link">🎟️ Book Ticket</Link></li>
//           <li><Link to="/#profile" className="menu-link">👤 Profile</Link></li>
//           <li><Link to="/#search" className="menu-link">🔍 Search Trains</Link></li>
//           <li><Link to="/#login" className="menu-link">🚪 Login</Link></li>
//         </ul>
//       </div>
//       <div className="main-content" style={{ marginTop: "70px" }}>
//         <div className="topbar">
//           <h2 className="welcome-text">🚆 Welcome to Indian Railway</h2>
//         </div>
//         <div className="hero" id="hero">
//           <img src={heroTrain} alt="train" />
//           <div className="hero-text">
//             <h1>Book Your Journey</h1>
//           </div>
//         </div>

//         <div className="search-box" id="search">
//           <h2 className="search-title">Search Trains</h2>
//           <div className="search-form">
//             <input type="text" placeholder="From" />
//             <input type="text" placeholder="To" />
//             <input type="date"/>

//             <select style={{ padding:'10px',borderRadius:'5px',background:'#222',color:'#fff',border:'1px solid #444',}}>
//               <option value = "All">All calsses(1A,2A,3A,SL)</option>
//               <option value = "1A">AC First Class(1A)</option>
//               <option value = "2A">AC 2-Tier(2A)</option>
//               <option value = "3A">AC 3-Tier(3A)</option>
//               <option value = "SL">Sleeper(SL)</option> 
//             </select>

//             <button>Search Train</button>
//           </div>
//           <div style={{display:'flex',gap:'20px',marginTop:'20px',paddingLeft: '5px', color: '#ccc'}}>
//             <label><input type ="radio" name= "quota" defaault checked/>General</label>
//             <label><input type ="radio" name= "quota" />TATKAL</label>
//             <label><input type ="radio" name= "quota" />PREMIUM TATKAL</label>
//             <label><input type="radio" name="quota" /> Lower Berth/Sr. Citizen</label>
//           </div>

//         </div>
//       <div className="scroll-section sub-page-card" id="bookticket">
//           <h2 className="section-title">🎟️ Purchase Tickets</h2>
//           <Bookticket />
//         </div>

//         <div className="scroll-section sub-page-card" id="mybook">
//           <h2 className="section-title">🎫 Your Booked Trips</h2>
//           <Mybooking />
//         </div>
//         <div className="scroll-section sub-page-card" id="profile">
//           <h2 className="section-title">👤 Profile Dashboard</h2>
//           <Profile />
//         </div>
//         <div className="scroll-section sub-page-card" id="login">
//           <h2 className="section-title">🚪 Login to Your Account</h2>
//           <Login />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;


import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import { useLocation, Link } from 'react-router-dom';
import "./Dashboard.css";
import heroTrain from "../assets/dashboard-train.png";

import Bookticket from './Bookticket';
import Mybooking from './Mybooking';
import Login from './Login';
import Profile from './Profile';
import RegisteredUsers from './RegisteredUsers';

const Dashboard = () => {
  const { hash } = useLocation();
  const [activeSection, setActiveSection] = useState('hero');
  const [fromStation, setFromStation] = useState('');
  const [toStation, setToStation] = useState('');
  const [searchResult, setSearchResult] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    } else {
      setCurrentUser(null);
    }
  }, []);

  useEffect(() => {
    if (hash) {
      const timer = setTimeout(() => {
        const id = hash.replace("#", "");
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 50);

      return () => clearTimeout(timer);
    }
  }, [hash]);


  useEffect(() => {
    const handleScrollSpy = () => {
      const sections = ['hero', 'search', 'bookticket', 'mybook', 'profile', 'login'];
      const scrollContainer = document.querySelector('.main-content');

      if (!scrollContainer) return;
      const scrollPosition = scrollContainer.scrollTop + 150;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const topOffset = element.offsetTop;
          const elementHeight = element.offsetHeight;

          if (scrollPosition >= topOffset && scrollPosition < (topOffset + elementHeight)) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    const mainContentArea = document.querySelector('.main-content');
    if (mainContentArea) {
      mainContentArea.addEventListener('scroll', handleScrollSpy);
      handleScrollSpy(); // Run once initially

      return () => {
        mainContentArea.removeEventListener('scroll', handleScrollSpy);
      };
    }
  }, []);
  const handleSearchTrains = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const queryUrl = `http://localhost:6000/api/trains/search?from=${fromStation.trim().toUpperCase()}&to=${toStation.trim().toUpperCase()}`;
      const response = await fetch(queryUrl);
      const result = await response.json();
      if (result.success) {
        setSearchResult(result.trains);
      } else {
        setSearchResult([]);
      }

    } catch (error) {
      console.error("Error linking with search router API:", error);
      setSearchResults([]);
    } finally {
      setHasSearched(true);
      setLoading(false);
    }
  };
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    alert("Logged out successfully");
    window.location.reload();
  };

  return (
    <div className="dashboard-container">
      <Navbar />

      <div className="sidebar" style={{ marginTop: "70px" }}>
        <div className="logo">🚆 Railway Reservation</div>
        <ul className="menu">
          <li className={activeSection === 'hero' ? 'active-item' : ''}>
            <Link to="/#hero" className="menu-link">🏠 Dashboard</Link>
          </li>
          <li className={activeSection === 'search' ? 'active-item' : ''}>
            <Link to="/#search" className="menu-link">🔍 Search Trains</Link>
          </li>
          <li className={activeSection === 'bookticket' ? 'active-item' : ''}>
            <Link to="/#bookticket" className="menu-link">🎟️ Book Ticket</Link>
          </li>
          <li className={activeSection === 'mybook' ? 'active-item' : ''}>
            <Link to="/#mybook" className="menu-link">🎫 My Bookings</Link>
          </li>
          <li className={activeSection === 'profile' ? 'active-item' : ''}>
            <Link to="/#profile" className="menu-link">👤 Profile</Link>
          </li>
          <li className={activeSection === 'users' ? 'active-item' : ''}>
            <Link to="/#users" className="menu-link">👥 Passengers</Link>
          </li>
        </ul>
      </div>

      <div className="main-content" style={{ marginTop: "70px" }}>
        <div className="topbar">
          <h2 className="welcome-text">🚆 Welcome to Indian Railway</h2>
        </div>

        <div className="hero scroll-section" id="hero">
          <img src={heroTrain} alt="train" />
          <div className="hero-text">
            <h1>Book Your Journey</h1>
            <p className="hero-subtitle">Plan your trip with ease and comfort</p>
            <blockquote className="journey-quote">
              "Every journey begins with a ticket and ends with memories."
            </blockquote>
          </div>
        </div>

        <div className="search-box scroll-section" id="search">
          <h2 className="search-title">Search Trains</h2>
          <div className="search-form">
            <input type="text" placeholder="From" />
            <input type="text" placeholder="To" />
            <input type="date" />

            <select style={{ padding: '10px', borderRadius: '5px', background: '#222', color: '#fff', border: '1px solid #444' }}>
              <option value="All">All classes (1A, 2A, 3A, SL)</option>
              <option value="1A">AC First Class (1A)</option>
              <option value="2A">AC 2-Tier (2A)</option>
              <option value="3A">AC 3-Tier (3A)</option>
              <option value="SL">Sleeper (SL)</option>
            </select>

            <button>Search Train</button>
          </div>

          <div style={{ display: 'flex', gap: '20px', marginTop: '20px', paddingLeft: '5px', color: '#ccc' }}>
            <label><input type="radio" name="quota" defaultChecked /> General</label>
            <label><input type="radio" name="quota" /> TATKAL</label>
            <label><input type="radio" name="quota" /> PREMIUM TATKAL</label>
            <label><input type="radio" name="quota" /> Lower Berth/Sr. Citizen</label>
          </div>
        </div>

        <div className="scroll-section sub-page-card" id="bookticket">
          <h2 className="section-title">🎟️ Purchase Tickets</h2>
          <Bookticket />
        </div>

        <div className="scroll-section sub-page-card" id="mybook">
          <h2 className="section-title">🎫 Your Booked Trips</h2>
          <Mybooking />
        </div>

        <div className="scroll-section sub-page-card" id="profile">
          <h2 className="section-title">👤 Profile Dashboard</h2>
          <Profile />
        </div>

        <div className="scroll-section sub-page-card" id="login">
          <h2 className="section-title">🚪 Login to Your Account</h2>
          <Login />
        </div>

        <div className="scroll-section sub-page-card" id="users">
    <h2 className="section-title">👥 Registered Passenger Database</h2>
    <RegisteredUsers />
  </div>

      </div>
    </div>
  );
};

export default Dashboard;