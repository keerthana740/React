import React, { useState } from "react"; 
import axios from "axios"; 
import { useNavigate } from "react-router-dom"; 
function Login() { 
const [email, setEmail] = useState(""); 
const [password, setPassword] = useState(""); 
const navigate = useNavigate(); 
const handleLogin = async (e) => { 
e.preventDefault(); 
try { 
const res = await axios.post("http://localhost:5000/api/auth/login", { 
email, 
password 
}); 
// Store JWT & Role 
localStorage.setItem("token", res.data.token); 
localStorage.setItem("role", res.data.role); 
// Role-based redirect 
if (res.data.role === "admin") { 
navigate("/admin/dashboard"); 
} else { 
navigate("/user/home"); 
} 
} catch (error) { 
alert("Invalid credentials"); 
} 
}; 
return ( 
<form onSubmit={handleLogin}> 
<input 
type="email" 
placeholder="Email" 
onChange={(e) => setEmail(e.target.value)} 
/> 
<input 
type="password" 
placeholder="Password" 
onChange={(e) => setPassword(e.target.value)} 
/> 
<button type="submit">Login</button> 
</form> 
); 
} 
export default Login; 
