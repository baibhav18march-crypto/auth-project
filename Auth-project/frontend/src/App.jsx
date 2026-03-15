import React, { useState } from "react";
import axios from "axios";
import {
BrowserRouter as Router,
Routes,
Route,
useNavigate,
Navigate
} from "react-router-dom";


function Register(){

const [username,setUsername] = useState("");
const [password,setPassword] = useState("");

const navigate = useNavigate();

const registerUser = async () => {

try{

await axios.post("http://127.0.0.1:5000/register",{
username,
password
});

alert("User Registered Successfully");

navigate("/login");

}catch(error){

console.log(error);
alert("Registration failed");

}

};

return(

<div>

<h2>Register</h2>

<input
type="text"
placeholder="Username"
onChange={(e)=>setUsername(e.target.value)}
/>

<br/>

<input
type="password"
placeholder="Password"
onChange={(e)=>setPassword(e.target.value)}
/>

<br/>

<button onClick={registerUser}>Register</button>

<br/>

<button onClick={()=>navigate("/login")}>
Go to Login
</button>

</div>

);

}


function Login(){

const [username,setUsername] = useState("");
const [password,setPassword] = useState("");

const navigate = useNavigate();

const loginUser = async () => {

try{
    const res = await axios.post("http://127.0.0.1:5000/login",{
username,
password
});



if(res.data.message === "success"){
navigate("/dashboard");
}
else{
alert("Invalid credentials");
}

}catch(error){

console.log(error);
alert("Login failed");

}

};

return(

<div>

<h2>Login</h2>

<input
type="text"
placeholder="Username"
onChange={(e)=>setUsername(e.target.value)}
/>

<br/>

<input
type="password"
placeholder="Password"
onChange={(e)=>setPassword(e.target.value)}
/>

<br/>

<button onClick={loginUser}>Login</button>

</div>

);

}


function Dashboard(){

const navigate = useNavigate();

const logout = ()=>{
navigate("/login");
};

return(

<div>

<h2>Welcome to Dashboard</h2>

<button onClick={logout}>Logout</button>

</div>

);

}


function App(){

return(

<Router>

<Routes>

<Route path="/" element={<Navigate to="/register"/>} />

<Route path="/register" element={<Register/>} />

<Route path="/login" element={<Login/>} />

<Route path="/dashboard" element={<Dashboard/>} />

</Routes>

</Router>

);

}

export default App;