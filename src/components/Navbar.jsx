
import React from "react";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-sky-300 px-6 py-4 flex justify-between items-center shadow-md">
      
      <h1 className="text-2xl font-bold text-sky-900">Mega+</h1>

      
      <div className="flex-1 mx-6">
        <input
          type="text"
          placeholder="Search..."
          className="w-full max-w-md px-4 py-2 rounded-lg border border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-600 bg-white text-sky-900"
        />
      </div>

     
      <button className="px-5 py-2 rounded-lg font-bold text-sky-700 bg-white border border-sky-500 hover:bg-sky-100">
        Login
      </button>
    </nav>
  );
};

export default Navbar;



