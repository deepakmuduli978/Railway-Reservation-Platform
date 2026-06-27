// import React from 'react';

// const Mybooking = () => {
//   const pastBookings = [
//     { pnr: "432-8765431", train: "Rajdhani Express (12424)", date: "28-Jun-2026", route: "NDLS ➔ GHY", status: "CONFIRMED", seat: "A1 - Berth 22 (UB)" },
//     { pnr: "210-9876542", train: "Shatabdi Express (12002)", date: "04-Jul-2026", route: "NDLS ➔ BPL", status: "WL 4 / WL 2", seat: "N/A" }
//   ];

//   return (
//     <div style={{ color: '#fff', padding: '10px' }}>
//       <p style={{ color: '#aaa', marginBottom: '20px' }}>Monitor your live upcoming journeys and active PNR statuses.</p>
      
//       <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
//         {pastBookings.map((ticket, index) => (
//           <div key={index} style={{ background: '#1c1d24', borderRadius: '8px', padding: '20px', border: '1px solid #333', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//             <div>
//               <span style={{ fontSize: '0.85rem', color: '#ff6b00', fontWeight: 'bold', display: 'block' }}>PNR: {ticket.pnr}</span>
//               <h3 style={{ margin: '5px 0' }}>{ticket.train}</h3>
//               <p style={{ margin: 0, color: '#ccc', fontSize: '0.9rem' }}>{ticket.route} | <span style={{ color: '#aaa' }}>{ticket.date}</span></p>
//             </div>
            
//             <div style={{ textAlign: 'right' }}>
//               <span style={{ 
//                 padding: '5px 12px', 
//                 borderRadius: '20px', 
//                 fontSize: '0.8rem', 
//                 fontWeight: 'bold',
//                 background: ticket.status === "CONFIRMED" ? 'rgba(40, 167, 69, 0.2)' : 'rgba(255, 193, 7, 0.2)',
//                 color: ticket.status === "CONFIRMED" ? '#28a745' : '#ffc107',
//                 display: 'inline-block'
//               }}>
//                 {ticket.status}
//               </span>
//               <p style={{ margin: '8px 0 0 0', fontSize: '0.85rem', color: '#aaa' }}>{ticket.seat}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Mybooking;

import React, { useState } from 'react';

const Mybooking = () => {
  const [bookings, setBookings] = useState([
    {
      pnr: "432-8765431",
      train: "Vande Bharat Express (22436)",
      date: "28-Jun-2026",
      route: "NDLS ➔ BSB",
      status: "CONFIRMED",
      seat: "C4 - Seat 12 (Window)",
      delay: "On Time",
      currentProgress: 65, // Percentage of distance covered
      stops: [
        { name: "NDLS", passed: true, time: "06:00 AM" },
        { name: "CNB", passed: true, time: "10:20 AM" },
        { name: "PRYJ", passed: false, time: "12:15 PM" },
        { name: "BSB", passed: false, time: "02:00 PM" }
      ]
    }
  ]);

  return (
    <div style={{ padding: '10px' }}>
      <p style={{ color: '#666', marginBottom: '20px' }}>Monitor your live upcoming journeys and tracking positions.</p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {bookings.map((ticket, index) => (
          <div key={index} style={{ background: '#ffffff', borderRadius: '15px', padding: '25px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
            
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f1f5f9', paddingBottom: '15px', marginBottom: '15px' }}>
              <div>
                <span style={{ fontSize: '0.85rem', color: '#fd610d', fontWeight: 'bold' }}>PNR: {ticket.pnr}</span>
                <h3 style={{ margin: '5px 0 0 0', color: '#001f54' }}>{ticket.train}</h3>
                <p style={{ margin: '2px 0 0 0', color: '#64748b', fontSize: '0.9rem' }}>{ticket.route} | {ticket.date}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ padding: '6px 14px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold', background: '#e2fbe8', color: '#28a745' }}>
                  {ticket.status}
                </span>
                <p style={{ margin: '8px 0 0 0', fontSize: '0.85rem', color: '#1e293b', fontWeight: '600' }}>{ticket.seat}</p>
              </div>
            </div>

            {/* LIVE TRACK SIMULATION ENGINE */}
            <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '12px', border: '1px solid #edf2f7' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#0f172a' }}>Live Running Status</span>
                <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: ticket.delay === "On Time" ? '#28a745' : '#ef4444' }}>
                  🟢 {ticket.delay}
                </span>
              </div>

              {/* Graphical Timeline Track */}
              <div style={{ position: 'relative', margin: '30px 10px 15px 10px', height: '6px', background: '#cbd5e1', borderRadius: '10px' }}>
                {/* Active progress color filling bar */}
                <div style={{ width: `${ticket.currentProgress}%`, height: '100%', background: '#fd610d', borderRadius: '10px', transition: 'width 1.5s ease-in-out' }}></div>
                
                {/* Moving Train Character Indicator */}
                <div style={{ position: 'absolute', left: `${ticket.currentProgress}%`, top: '-14px', transform: 'translateX(-50%)', fontSize: '1.4rem', transition: 'left 1.5s ease-in-out', zIndex: 10 }}>
                  🚄
                </div>

                {/* Draw Station Milestone Pins */}
                <div style={{ display: 'flex', justifyContent: 'space-between', position: 'absolute', top: '-5px', width: '100%' }}>
                  {ticket.stops.map((stop, sIdx) => (
                    <div key={sIdx} style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <div style={{
                        width: '16px',
                        height: '16px',
                        borderRadius: '50%',
                        background: stop.passed ? '#fd610d' : '#cbd5e1',
                        border: '3px solid #fff',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                      }}></div>
                      <span style={{ marginTop: '8px', fontSize: '0.75rem', fontWeight: 'bold', color: stop.passed ? '#0f172a' : '#64748b' }}>{stop.name}</span>
                      <span style={{ fontSize: '0.7rem', color: '#94a3b8' }}>{stop.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default Mybooking;