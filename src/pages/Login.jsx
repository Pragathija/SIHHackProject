import React, { useState } from "react";
import axios from "axios";

export default function Login(){
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const handleSubmit = async (e)=>{
    e.preventDefault();
    try{
      const res = await axios.post("http://localhost:8000/login", {email, password});
      alert("Logged in: " + JSON.stringify(res.data));
    }catch(err){
      alert("Login failed");
    }
  };
  return (
    <div className="max-w-md mx-auto card">
      <h2 className="text-2xl font-bold text-aqua-700 mb-4">Login</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full p-3 rounded-md border" required />
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" className="w-full p-3 rounded-md border" required />
        <button className="w-full py-3 rounded-md bg-aqua-600 text-white">Login</button>
      </form>
    </div>
  );
}
