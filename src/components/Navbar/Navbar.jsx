import React from 'react';
import { Link, NavLink } from 'react-router'; // Fixed import
import useAuth from '../../hooks/useAuth';

const Navbar = () => {
  const { user, logOut,updateUserProfile } = useAuth();

  const navItems = [
    { to: '/', label: 'Home' },
    { to: '/contactUs', label: 'Contact Us' },
  ];

  const handleLogout = () => {
     logOut()
            .then(result => { console.log(result) })
            .catch(error => console.log(error))
    ;
  };

  const renderNavLinks = navItems.map(({ to, label }) => (
    <NavLink
      key={to}
      to={to}
      className={({ isActive }) =>
        `px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
          isActive
            ? 'bg-green-500 text-white shadow-md'
            : 'text-white hover:text-gray-900 hover:bg-gray-100'
        }`
      }
    >
      {label}
    </NavLink>
  ));

  return (
    <div className="navbar bg-[#003153] shadow-sm">
      {/* Navbar Start */}
      <div className="navbar-start lg:mx-20">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu bg-[#003153] menu-sm dropdown-content rounded-box z-10 mt-3 w-52 p-2 shadow"
          >
            {renderNavLinks}
            {user && (
              <NavLink
                to="/dashboard"
               className={({ isActive }) =>
                `px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-green-500 text-white shadow-md'
                    : 'text-white hover:text-gray-900 hover:bg-gray-100'
                }`
              }
              >
                Dashboard
              </NavLink>
            )}
          </ul>
        </div>

        {/* Logo */}
        <div className="flex items-center">
          <img
            src="https://cdn.builtin.com/cdn-cgi/image/f=auto,fit=contain,w=200,h=200,q=100/sites/www.builtin.com/files/2021-12/axial-logo.png"
            className="w-10 h-10"
            alt="Logo"
          />
          <NavLink
            to="/"
            className="btn btn-ghost text-white text-xl hidden lg:block"
          >
            Axial <span className='text-green-500'>Construct</span> 
          </NavLink>
        </div>
      </div>

      {/* Navbar Center */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          {renderNavLinks}
          {user && (
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-green-500 text-white shadow-md'
                    : 'text-white hover:text-gray-900 hover:bg-gray-100'
                }`
              }
            >
              Dashboard
            </NavLink>
          )}
        </ul>
      </div>

      {/* Navbar End */}
      <div className="navbar-end">
        {!user ? (
          <div className="space-x-2 ml-2">
            <Link to="/login" className="btn btn-outline p-2 text-white">
              Login
            </Link>
            <Link to="/register" className="bg-green-500  p-2 rounded-[5px]">
              Register
            </Link>
          </div>
        ) : (
          <div className="dropdown dropdown-end ml-2">
            <div tabIndex={0} className="btn btn-ghost btn-circle avatar">
              <div className="w-10 rounded-full">
                <img
                  src={updateUserProfile.photoURL || 'https://i.pravatar.cc/150?img=3'}
                  alt="User"
                />
              </div>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-10 p-2 shadow bg-base-100 rounded-box w-40"
            >
              <li>
                <button className='hover:bg-red-600 py-2 text-center text-lg' onClick={handleLogout}>Logout</button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
