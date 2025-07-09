import React from 'react';
import { NavLink } from 'react-router';

const Register = () => {
      return (
        
    <div className="flex flex-row-reverse h-screen font-sans">
      {/* right Login Panel */}
      
      <div className="flex-1 flex flex-col justify-center items-center px-10">
        {/* Logo */}
    
        
        

        {/* Heading */}
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Create to Your Account</h2>
        <p className="text-gray-500 mb-6">Create using social networks</p>

        {/* Social Buttons */}
        <div className="flex gap-4 mb-6">
          <button className="bg-gray-100 p-3 rounded-full shadow-sm hover:bg-gray-200">🔵</button>
          
        </div>

        {/* Divider */}
        <div className="flex items-center w-full max-w-md mb-6">
          <div className="flex-grow h-px bg-gray-300"></div>
          <span className="px-3 text-gray-400 text-sm">OR</span>
          <div className="flex-grow h-px bg-gray-300"></div>
        </div>

        {/* Form */}
        
       
      </div>
      

      {/* Right Signup Panel */}
      
      <div className="hidden md:flex flex-col justify-center items-center w-1/2 bg-gradient-to-br from-purple-600 to-red-500 text-white px-10 relative">
      
        <div className="text-center">
          
          <h3 className="text-3xl font-bold mb-4">Already Have an Account?</h3>
          
          <NavLink to='/login' className="bg-white text-emerald-500 font-medium px-6 py-2 rounded-full shadow hover:bg-black hover:text-white transition animate-bounce">
        Login
          </NavLink>
        </div>
    
      </div>
      
    </div>
  );
};

export default Register;