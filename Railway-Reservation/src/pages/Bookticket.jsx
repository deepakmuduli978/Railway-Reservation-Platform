// import React from 'react'
// const Bookticket=()=>{
//   return(
//     <div style ={{ color:'#fff',padding:'10px'}}>
//       <p style={{color:'#aaa'}}>Enter traveller specifications to genertae your e-ticket</p>
//       <from style={{ display:'flex',flexDirection:'column',gap:'15px',marginTop:'20px' }}>
//         <div style={{background:'#1c1d24',padding:'20px',borderRadius:'10px',borderLeft:'4px solid #ff6b00'}}>
//           <strong>Selected Run :</strong>12626 - kerela express| NDLC TO TVC
//         </div>

//       <div style ={{ dipaly:'grid',gridTemplateColumns:'2fr 1fr 1fr 1fr',gap:'10px'}}>
//         <input type="text" placeholder="Passenger Full Name" style={{ padding: '10px', borderRadius: '5px', border: '1px solid #444', background: '#222', color: '#fff' }} />
//           <input type="number" placeholder="Age" style={{ padding: '10px', borderRadius: '5px', border: '1px solid #444', background: '#222', color: '#fff' }} />
          
//           <select style={{ padding: '10px', borderRadius: '5px', border: '1px solid #444', background: '#222', color: '#fff' }}>
//             <option value="">Gender</option>
//             <option value="M">Male</option>
//             <option value="F">Female</option>
//             <option value="O">Other</option>
//           </select>
//           <select style={{ padding: '10px', borderRadius: '5px', border: '1px solid #444', background: '#222', color: '#fff' }}>
//             <option value="">Berth Preference</option>
//             <option value="Lower">Lower Berth</option>
//             <option value="Middle">Middle Berth</option>
//             <option value="Upper">Upper Berth</option>
//             <option value="Side Lower">Side Lower</option>
//           </select>
//       </div>
//       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
//           <div>
//             <span style={{ color: '#aaa' }}>Base Fare: </span>
//             <span style={{ fontSize: '1.4rem', color: '#ff6b00', fontWeight: 'bold' }}>₹745.00</span>
//           </div>
//           <button type="submit" style={{ background: '#ff6b00', color: '#fff', border: 'none', padding: '12px 30px', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer' }}>
//             Proceed to Payment
//           </button>
//         </div>
//       </from>
//     </div>
//   )
// };
// export default Bookticket;


import React, { useState } from 'react';

const Bookticket = () => {
  const [selectedSeat, setSelectedSeat] = useState(null);
  const baseFare = 680;
  const generateLhbBerths =()=>{
    const berths=[]
    for (let i = 1 ; i<=84;i++){
      let type="";
      if (i<84){
        if (i==85) type ="LB(LOWER)";
        else if (i==86) type ="UB(UPPER)";
        else if (i==87) type ="MB(MIDDLE)";
        else if (i==89) type ="SUB(SIDE UPPER)";
      }else{
        const remainder = i%8;
        if(remainder===i%8 ){
          if(remainder===i%8){
            if (remainder===1 || remainder ===4) type ="LB";
            else if (remainder ===2 || remainder === 5)type ="MB";
            else if (remainder ===3 || remainder === 6)type ="UB";
            else if (remainder ===7 )type ="SL";
            else if (remainder===0) type ="SU";
          }
        }
      }
      const isOccupied = i ===2||i===6||i===15||i === 24 || i === 44 || i === 71 || i === 80;
      

      berths.push({
        id:`${coachNumber}-${i}`,
        coachNumber:coachNumber,
        berthNumber:i,
        type:isLower? 'LB': isSide ? 'SL': 'UB',
        occupied:Math.random()<0.3,


      })
    }
  }

  // Mock layout array of berth configurations matching standard Indian Railway layouts
  const trainBerths = [
    { number: 1, type: "LB (Lower)", occupied: false },
    { number: 2, type: "MB (Middle)", occupied: true },
    { number: 3, type: "UB (Upper)", occupied: false },
    { number: 4, type: "LB (Lower)", occupied: false },
    { number: 5, type: "MB (Middle)", occupied: false },
    { number: 6, type: "UB (Upper)", occupied: true },
    { number: 7, type: "SL (Side Lower)", occupied: false },
    { number: 8, type: "SU (Side Upper)", occupied: false },
  ];

  const handleSeatClick = (berth) => {
    if (berth.occupied) return; // Prevent selection of already booked berths
    setSelectedSeat(selectedSeat === berth.number ? null : berth.number);
  };

  return (
    <div style={{ padding: '10px' }}>
      <p style={{ color: '#666', marginBottom: '25px' }}>Provide target details and select an available berth allocation.</p>
      
      <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        {/* Input fields row */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '15px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#001f54' }}>Passenger Name</label>
            <input type="text" placeholder="Full Name" style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#001f54' }}>Age</label>
            <input type="number" placeholder="Age" style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#001f54' }}>Gender</label>
            <select style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#fff' }}>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        {/* INTERACTIVE COACH MAP LAYOUT SECTION */}
        <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '15px', border: '1px solid #e2e8f0' }}>
          <h4 style={{ margin: '0 0 15px 0', color: '#001f54' }}>💺 Dynamic Coach Seating Map (Sleeper/3AC layout)</h4>
          
          {/* Legend indicator flags */}
          <div style={{ display: 'flex', gap: '20px', marginBottom: '20px', fontSize: '0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '16px', height: '16px', background: '#cbd5e1', borderRadius: '4px' }}></div> Available
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '16px', height: '16px', background: '#fd610d', borderRadius: '4px' }}></div> Selected
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '16px', height: '16px', background: '#e2e8f0', borderRadius: '4px', opacity: 0.5 }}></div> Booked (Unavailable)
            </div>
          </div>

          {/* Grid Layout Representing train coach panel sections */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', maxWidth: '500px', margin: '0 auto' }}>
            {trainBerths.map((berth) => {
              const isSelected = selectedSeat === berth.number;
              return (
                <button
                  key={berth.number}
                  type="button"
                  disabled={berth.occupied}
                  onClick={() => handleSeatClick(berth)}
                  style={{
                    padding: '15px 10px',
                    borderRadius: '8px',
                    border: '1px solid #cbd5e1',
                    cursor: berth.occupied ? 'not-allowed' : 'pointer',
                    background: isSelected ? '#fd610d' : berth.occupied ? '#e2e8f0' : '#ffffff',
                    color: isSelected ? '#ffffff' : berth.occupied ? '#94a3b8' : '#0f172a',
                    opacity: berth.occupied ? 0.5 : 1,
                    transition: 'all 0.2s ease',
                    boxShadow: isSelected ? '0 4px 12px rgba(253, 97, 13, 0.3)' : 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <span style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>💺 {berth.number}</span>
                  <span style={{ fontSize: '0.65rem', textTransform: 'uppercase' }}>{berth.type.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Pricing Layout Checkout Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px', borderTop: '1px solid #edf2f7', paddingTop: '20px' }}>
          <div>
            <span style={{ color: '#64748b', fontSize: '0.9rem' }}>Estimated Dynamic Fare: </span>
            <span style={{ fontSize: '1.6rem', color: '#fd610d', fontWeight: 'bold' }}>
              ₹{selectedSeat ? baseFare : 0}.00
            </span>
          </div>
          <button 
            type="submit" 
            disabled={!selectedSeat}
            style={{ 
              background: selectedSeat ? '#ff6600' : '#cbd5e1', 
              color: 'white', 
              border: 'none', 
              padding: '14px 32px', 
              borderRadius: '8px', 
              fontWeight: 'bold', 
              cursor: selectedSeat ? 'pointer' : 'not-allowed',
              transition: 'background 0.2s ease'
            }}
          >
            Confirm & Proceed to Pay
          </button>
        </div>

      </form>
    </div>
  );
};

export default Bookticket;