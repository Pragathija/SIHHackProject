import React from "react";
import { Link } from "react-router-dom";  

export default function Header(){
  return (
    <header className="bg-white-60 backdrop-blur-sm sticky top-0 z-40">
      <div className="container mx-auto flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-aqua-400 to-aqua-600 flex items-center justify-center text-white font-bold">TM</div>
          <div>
            <h1 className="text-xl font-semibold text-aqua-700">TeleMedicine</h1>
            <p className="text-sm text-gray-500">Simple telehealth template</p>
          </div>
        </div>
        <nav className="flex items-center gap-4">
          <Link to="/" className="px-4 py-2 rounded-full hover:bg-aqua-50">Home</Link>
          <Link to="/login" className="px-4 py-2 rounded-full bg-aqua-600 text-white">Login</Link>
          <Link to="/signup" className="px-4 py-2 rounded-full bg-aqua-600 text-white">Signup</Link>
        </nav>
      </div>
    </header>
  );
}
