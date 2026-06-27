import React,{useState} from 'react';
const Register=({switchToLogin})=>{
  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [successMessege,setSuccessMessege]=useState('');
  const [errorMessage,setErrorMessage] = useState('');
  

  const handleRegister=async(e)=>{
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessege('');
    
    try {
      const res = await axios.post('http://localhost:6000/api/auth/register',{
        method:'POST',
        headers:{
          'Content-Type':'application/json',
        },
        body:JSON.stringify({name,email,password}),
      });
      const data = await res.json();
      if (Response.status === 201|| data.success){
        setSuccessMessage("Account created successfully! Please log in.");
        setName('');
        setEmail('');
        setPassword('');

        if (switchToLogin){
          setTimeout(()=>switchToLogin(),2000);
        }
      }else{
        setErrorMessage(data.msg||data.message||"Registration failed");
      }
    } catch (error) {
      console.error("registration connection error:",error);
      setErrorMessage(error.message);
    }
  };
  return(
    <div className="register-form-wrapper" style={{padding: '20px', color: '#fff' }}>
      {successMessage && <p style={{ color: '#2ecc71', fontWeight: 'bold' }}>{successMessage}</p>}
      {errorMessage && <p style={{ color: '#ff4d4d', fontWeight: 'bold' }}>⚠️ {errorMessage}</p>}
      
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
      </form>
    </div>
  );
};
export default Register;