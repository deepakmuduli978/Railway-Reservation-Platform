import React from 'react';

const Profile = ({user}) => {
  if (!user){
    return(
      <div style={{padding:'30px',textAlign:'center',color:'#aaa',background:'#1c1d24',borderRadius: '10px', border: '1px solid #333'}}>
        <p> Please log in or regester an account to view your live profile pannel.</p>
      </div>
    );
  }
  const getInitials = (name) => {
    if(!name) return "U";
    const parts = name.split(" ");
    if (parts.length>1){
      return (parts[0][0]+parts[1][0]).toUpperCase();
    }  
    return name.slice(0, 2).toUpperCase();
  };
  return (
    <div style={{ color: '#fff', padding: '10px' }}>
      
      {/* --- PROFILE HEADER --- */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', paddingBottom: '20px', borderBottom: '1px solid #333' }}>
        
        {/* Dynamic Initials Avatar Badge */}
        <div style={{ width: '70px', height: '70px', borderRadius: '50%', background: '#ff6b00', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 'bold' }}>
          {getInitials(user.name)}
        </div>
        
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {/* Dynamic Full Name */}
            <h2 style={{ margin: 0 }}>{user.name}</h2>
            <span style={{ background: '#007bff', color: '#fff', fontSize: '0.7rem', padding: '3px 8px', borderRadius: '10px', fontWeight: 'bold' }}>
              KYC VERIFIED
            </span>
          </div>
          {/* Dynamic User ID Reference */}
          <p style={{ margin: '5px 0 0 0', color: '#aaa' }}>
            User ID: {user.id || user._id || "rail_user"} | Member Since: 2026
          </p>
        </div>
      </div>

      {/* --- LAYOUT TILES GRID --- */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '25px' }}>
        
        {/* Wallet Balance Card */}
        <div style={{ background: '#1c1d24', padding: '20px', borderRadius: '8px', border: '1px solid #333' }}>
          <h4 style={{ margin: '0 0 10px 0', color: '#aaa' }}>💵 Linked Railway Wallet Balance</h4>
          <span style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#28a745' }}>₹2,450.00</span>
          <button style={{ display: 'block', marginTop: '10px', background: 'none', border: '1px solid #ff6b00', color: '#ff6b00', padding: '5px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '0.85rem' }}>
            + Topup Wallet
          </button>
        </div>

        {/* Dynamic Personal Information Card */}
        <div style={{ background: '#1c1d24', padding: '20px', borderRadius: '8px', border: '1px solid #333' }}>
          <h4 style={{ margin: '0 0 10px 0', color: '#aaa' }}>📋 Personal Information</h4>
          {/* Dynamic Email Address */}
          <p style={{ margin: '12px 0 6px 0', fontSize: '0.9rem' }}>
            <strong>Email:</strong> {user.email}
          </p>
          <p style={{ margin: '6px 0', fontSize: '0.9rem' }}>
            <strong>Mobile:</strong> +91 9876543210
          </p>
          <p style={{ margin: '6px 0', fontSize: '0.9rem' }}>
            <strong>Primary Language:</strong> English / Hindi (IN)
          </p>
        </div>

      </div>
    </div>
  );
};

export default Profile;

 