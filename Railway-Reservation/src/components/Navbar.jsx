// import React from 'react';
// import { Link } from 'react-router-dom';

// const Navbar = () => {
//   return (
//     <nav className="top-navbar" style={{
//       position: 'fixed',
//       top: 0,
//       left: 0,
//       width: '100%',
//       display: 'flex',
//       gap: '20px',
//       background: '#0b0b0f',
//       padding: '20px',
//       zIndex: 2000,
//       boxSizing: 'border-box',
//     }}>
//       <div className="navbar-logo" style={{ color: '#fff', fontWeight: 'bold', marginRight: 'auto' }}>
//         🚆 Railway Reservation
//       </div>
//       <div className="navbar-links">
//         <Link to="/#hero" style={{ marginRight: '20px', color: '#fff', textDecoration: 'none', cursor: 'pointer' }}>
//           Home
//         </Link>
//         <Link to="/#search" style={{ color: '#fff', textDecoration: 'none', cursor: 'pointer' }}>
//           Search Trains
//         </Link>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


import React from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();

  const handleScroll = (section) => {
    navigate(`/#${section}`);
  };

  return (
    <nav
      className="top-navbar"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        display: 'flex',
        gap: '20px',
        background: '#0b0b0f',
        padding: '20px',
        zIndex: 2000,
        boxSizing: 'border-box',
      }}
    >
      <div
        className="navbar-logo"
        style={{
          color: '#fff',
          fontWeight: 'bold',
          marginRight: 'auto',
        }}
      >
        🚆 Railway Reservation
      </div>

      <div className="navbar-links">
        <button
          onClick={() => handleScroll("hero")}
          style={{
            background: "none",
            border: "none",
            color: "#fff",
            cursor: "pointer",
            marginRight: "20px",
            fontSize: "16px"
          }}
        >
          Home
        </button>

        <button
          onClick={() => handleScroll("login")}
          style={{
            background: "none",
            border: "none",
            color: "#fff",
            cursor: "pointer",
            fontSize: "16px"
          }}
        >
          🚪 Login
        </button>
      </div>
    </nav>
  );
};

export default Navbar;