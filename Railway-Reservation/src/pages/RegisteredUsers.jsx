import React, { useState, useEffect } from 'react';

const RegisteredUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/auth/users');
        const data = await response.json();
        if (data.success) {
          setUsers(data.users);
        }
      } catch (error) {
        console.error("Error pulling users data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  if (loading) return <p style={{ color: '#aaa', padding: '20px' }}>Loading registered travelers...</p>;

  return (
    <div style={{ color: '#fff', padding: '10px' }}>
      <h3 style={{ marginBottom: '20px', color: '#ff6b00' }}>👥 Registered Users Database</h3>
      
      <table style={{ width: '100%', borderCollapse: 'collapse', background: '#1c1d24', borderRadius: '8px', overflow: 'hidden' }}>
        <thead>
          <tr style={{ background: '#2a2b36', textAlign: 'left', color: '#aaa' }}>
            <th style={{ padding: '12px' }}>Name</th>
            <th style={{ padding: '12px' }}>Email Address</th>
            <th style={{ padding: '12px' }}>Database ID Reference</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u._id} style={{ borderBottom: '1px solid #333' }}>
              <td style={{ padding: '12px', fontWeight: 'bold' }}>{u.name}</td>
              <td style={{ padding: '12px', color: '#ccc' }}>{u.email}</td>
              <td style={{ padding: '12px', color: '#888', fontFamily: 'monospace', fontSize: '0.85rem' }}>{u._id}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default RegisteredUsers;