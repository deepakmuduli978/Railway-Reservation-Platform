// import React,{useState} from 'react';
// const Login =({onRegisterClick})=>{
//   const [email,setEmail]=useState('');
//   const [password,setPassword]=useState('');
//   const [errorMessage,setErrorMessage] = useState('');

//   const handleLoginSubmit = async(e) =>{
//     e.preventDefault();
//     setErrorMessage('');

//     try{
//       const response = await fetch('http://localhost:6000/api/auth/login',{
//         method:'post',
//         headers:{
//           'Content-Type':'application/json',
//         },
//         body:json.stringify({email,password}),
//       });
//       const data = await response.json();
//       if(data.success){
//         localStorage.setItem('token',data.token);
//         localStorage.setItem('user',JSON.stringify(data.user));

//         alert("Login successful!");

//         window.location.reload(); 
//       }else{
//         setErrorMessage(data.message||'invalid login details');
//       }
//     }catch(error){
//       console.error("login connection error:",error);
//       setErrorMessage('could not connect to authentication seerver');

//     }
//   };
//   return(
//     <div className="login-form-wrapper">
//       {errorMessage && (<p style={{color:"#ff4d4d",fontWeight:'bold'}}> ⚠️ {errorMessage}</p>)}
//       <form onSubmit={handleLoginSubmit} >
//         <input
//         type="email"
//         placeholder="ENTER EMAIL"
//         value={email}
//         onChange={(e)=>setEmail(e.target.value)}
//         required
//         style={{
//           padding:'10px',
//           borderRadius:'5px',
//           background:'#222',
//           color:'#fff',
//           border:'1px solid #444'
//         }}
//         />
//         <br></br>
//         <input
//         type="password"
//         placeholder='enter your password'
//         value={password}
//         onChange={(e)=>setPassword(e.target.value)}
//         required
//         style={{
//           padding:'10px',
//           borderRadius:'5px',
//           background:'#222',
//           color:'#fff',
//           border:'1px solid #444'
//         }}
//         />
//         <br></br>
//         <button
//         type="submit"
//         style={{
//           padding:'10px',
//           borderRadius:'5px',
//           background:'#fd610d',
//           color:'#fff',
//           border:'none',
//           fontWeight:'bold',
//           cursor:'pointer'
//         }}
//         >
//           {/* LOGIN
//         </button>
//         <br></br>
//         <p style={{fontSize:'14px',color:'#fff'}}>
//           don't have an account? <button onClick={switchToLogin} style={{background:'none',border:'none',color:'#fd610d',cursor:'pointer',textDecoration:'underline'}}>register here</button>

//         </p>

//       </form>
//     </div>
//   );
// };
// export default Login; */}
//         Sign In
//         </button>
//       </form>
//       <p style={{ marginTop: '15px', fontSize: '0.9rem', color: '#ccc' }}>
//         Don't have an account?{' '}
//         <span 
//           style={{ color: '#fd610d', cursor: 'pointer', textDecoration: 'underline' }}
//           onClick={() => alert("Toggle registration view or component here")}
//         >
//           Register here
//         </span>
//       </p>
//     </div>
//   );
// };

// export default Login;

import React, { useState } from 'react';

const Login = () => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    try {
      const response = await fetch('http://localhost:8000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        alert(`Welcome back, ${data.user.name}!`);
        window.location.reload();
      } else {
        setErrorMessage(data.message || 'Invalid login details.');
      }
    } catch (error) {
      console.error("Login connection error:", error);
      setErrorMessage('Could not connect to authentication server.');
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    try {
      const response = await fetch('http://localhost:8000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (response.status === 201 || data.success) {
        setSuccessMessage("🎉 Account created successfully! Switch to login to sign in.");
        if (data.user) {
          localStorage.setItem('token', data.token);
          if (data.token) {
            localStorage.setItem('token', data.token);
          }
          alert(`registration successfull,${data.user.name}!`);
          window.location.reload();
        }
        setName('');
        setEmail('');
        setPassword('');
      } else {
        setErrorMessage(data.msg || data.message || "Registration failed.");
      }
    } catch (error) {
      console.error("Registration connection error:", error);
      setErrorMessage("Could not connect to the registration server.");
    }
  };

  const toggleView = () => {
    setIsRegistering(!isRegistering);
    setErrorMessage('');
    setSuccessMessage('');
  };

  return (
    <div className="auth-form-wrapper" style={{ padding: '20px', color: '#fff' }}>
      {successMessage && <p style={{ color: '#2ecc71', fontWeight: 'bold' }}>{successMessage}</p>}
      {errorMessage && <p style={{ color: '#ff4d4d', fontWeight: 'bold' }}>⚠️ {errorMessage}</p>}

      {isRegistering ? (
        <form onSubmit={handleRegisterSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '400px' }}>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{ padding: '10px', borderRadius: '5px', background: '#222', color: '#fff', border: '1px solid #444' }}
          />
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ padding: '10px', borderRadius: '5px', background: '#222', color: '#fff', border: '1px solid #444' }}
          />
          <input
            type="password"
            placeholder="Create Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ padding: '10px', borderRadius: '5px', background: '#222', color: '#fff', border: '1px solid #444' }}
          />
          <button
            type="submit"
            style={{ padding: '10px', background: '#fd610d', color: '#fff', border: 'none', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer' }}
          >
            Sign Up
          </button>

          <p style={{ marginTop: '15px', fontSize: '0.9rem', color: '#ccc' }}>
            Already have an account?{' '}
            <span style={{ color: '#fd610d', cursor: 'pointer', textDecoration: 'underline' }} onClick={toggleView}>
              Login here
            </span>
          </p>
        </form>
      ) : (

        <form onSubmit={handleLoginSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '400px' }}>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ padding: '10px', borderRadius: '5px', background: '#222', color: '#fff', border: '1px solid #444' }}
          />
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ padding: '10px', borderRadius: '5px', background: '#222', color: '#fff', border: '1px solid #444' }}
          />
          <button
            type="submit"
            style={{ padding: '10px', background: '#fd610d', color: '#fff', border: 'none', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer' }}
          >
            Sign In
          </button>

          <p style={{ marginTop: '15px', fontSize: '0.9rem', color: '#ccc' }}>
            Don't have an account?{' '}
            <span style={{ color: '#fd610d', cursor: 'pointer', textDecoration: 'underline' }} onClick={toggleView}>
              Register here
            </span>
          </p>
        </form>
      )}
    </div>
  );
};
export default Login;