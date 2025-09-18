import React from "react";

export default function Footer(){
  return (
    <footer className="bg-white mt-8">
      <div className="container mx-auto p-6 text-center text-gray-600">
        © {new Date().getFullYear()} TeleMedicine — Built with ❤️ •
      </div>
    </footer>
  );
}
