// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import Bookticket from './pages/Bookticket';
// import Navbar from './components/Navbar';
// import Dashboard from "./pages/Dashboard"

// import Mybooking from './pages/Mybooking';
// import Login from './pages/Login';
// import Profile from './pages/Profile';
// function App() {


//   return (
//     <>
//    <BrowserRouter>
//    <Navbar/>
//    <Routes>
//     <Route path="/" element={<Dashboard />} />
//     <Route path="/mybook" element={<Mybooking/>}/>
//     <Route path="/bookticket" element={<Bookticket/>}/>
//     <Route path="/login" element={<Login/>}/>
//     <Route path="/profile" element={<Profile/>}/>

//     </Routes>
//    </BrowserRouter>
    
//     </>
//   )
// }

// export default App


// import React from 'react';
// import './App.css';
// import Navbar from './components/Navbar';
// import Dashboard from './pages/Dashboard';
// import Mybooking from './pages/Mybooking';
// import Bookticket from './pages/Bookticket';
// import Login from './pages/Login';
// import Profile from './pages/Profile';
// function App(){
//   return(
//     <div className="app-container">
//       <Navbar/>
//      <div className="spa-content">
//       <section id ="dashboard">
//         <Dashboard/>
//       </section>
//       <section id ="bookticket" className="spa-section">
//         <div className="section-card">
//         <Bookticket/>
//         </div>
//       </section>
//       <section id ="mybooking" className="spa-section">
//         <div className="section-card">
//         <Mybooking/>
//         </div>
//       </section>
//       <section id ="login" className="spa-section">
//        <div className="section-card">
//         <Login/>
//         </div>
//       </section>
//       <section id ="profile" className="spa-section">
//         <div className="section-card">
//         <Profile/>
//         </div>
//       </section>
//      </div>
//     </div>
//   )
// }
// export default App;


import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;