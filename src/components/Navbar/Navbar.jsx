import React, { useState } from 'react';
import { Link, NavLink } from 'react-router';

const Navbar = () => {
    const [user,setUser]= useState(null);
    
    const handleLogout = () => {
    // logout logic
    setUser(null);}

    return (
        <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start lg:mx-20">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <NavLink>Home</NavLink>
        <NavLink>About Us</NavLink>
       
      </ul>
    </div>
    <div className='flex'>
        <div><img src="https://cdn.builtin.com/cdn-cgi/image/f=auto,fit=contain,w=200,h=200,q=100/sites/www.builtin.com/files/2021-12/axial-logo.png"  className="w-10 h-10" alt="" /></div>
        <div><NavLink to='/' className="btn btn-ghost text-xl hidden lg:block">Axial Construct</NavLink></div>
        
    </div>
    
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      <li><a>Home</a></li>
    
      <li><a> About Us</a></li>
    </ul>
  </div>
  <div className="navbar-end">
    {!user ? (
          <div className="space-x-2 ml-2">
            <Link to="/login" className="btn btn-outline btn-sm">Login</Link>
            <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
          </div>
        ) : (
          <div className="dropdown dropdown-end ml-2">
            <div tabIndex={0} className="btn btn-ghost btn-circle avatar">
              <div className="w-10 rounded-full">
                <img src={user.photoURL || 'https://i.pravatar.cc/150?img=3'} alt="User" />
              </div>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-40"
            >
              <li>
                <button onClick={handleLogout}>Logout</button>
              </li>
            </ul>
          </div>
        )}
  </div>
</div>
    );
};

export default Navbar;