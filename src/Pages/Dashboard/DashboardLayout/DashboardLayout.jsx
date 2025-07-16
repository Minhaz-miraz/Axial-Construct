import React from 'react';
import { NavLink, Outlet } from 'react-router';
import useRole from '../../../hooks/useRole';
import useAuth from '../../../hooks/useAuth';

const DashboardLayout = () => {
    const { role, roleLoading } = useRole()
    const { user }
        = useAuth()
    console.log(role, roleLoading)
    return (
        <div className="drawer lg:drawer-open">
            <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
            <div className="drawer-content flex flex-col">

                {/* Navbar */}
                <div className="navbar bg-base-300 w-full lg:hidden">
                    <div className="flex-none ">
                        <label htmlFor="my-drawer-2" aria-label="open sidebar" className="btn btn-square btn-ghost">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                className="inline-block h-6 w-6 stroke-current"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h16M4 18h16"
                                ></path>
                            </svg>
                        </label>
                    </div>
                    <div className="mx-2 flex-1 px-2 lg:hidden">Dashboard</div>

                </div>
                {/* Page content here */}
                <Outlet></Outlet>
                {/* Page content here */}

            </div>
            <div className="drawer-side">
                <label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay"></label>
                <ul className="menu bg-[#003153] text-base-content min-h-full w-80 p-4">
                    {/* Sidebar content here */}
                    <img src="https://cdn.builtin.com/cdn-cgi/image/f=auto,fit=contain,w=200,h=200,q=100/sites/www.builtin.com/files/2021-12/axial-logo.png" alt="" className='w-10 h-10' />
                    <NavLink to="/" className="
                px-4 py-2 rounded-lg font-medium transition-all duration-200 text-white "
                    >
                        Home
                    </NavLink>

                    {role === 'employee' & !roleLoading &&
                        <>
                            <li>
                                <NavLink to="worksheet" className={({ isActive }) =>
                                    `px-4 py-2 rounded-lg font-medium transition-all duration-200 ${isActive
                                        ? 'bg-green-500 text-white shadow-md'
                                        : 'text-white hover:text-gray-900 hover:bg-gray-100'
                                    }`
                                }
                                >
                                    Work Sheet
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="payment-history" className={({ isActive }) =>
                                    `px-4 py-2 rounded-lg font-medium transition-all duration-200 ${isActive
                                        ? 'bg-green-500 text-white shadow-md'
                                        : 'text-white hover:text-gray-900 hover:bg-gray-100'
                                    }`
                                } >
                                    Payment History
                                </NavLink>
                            </li>
                        </>
                    }
                    {role === 'HR' & !roleLoading &&
                        <>
                            <li>
                                <NavLink to="employee-list" className={({ isActive }) =>
                                    `px-4 py-2 rounded-lg font-medium transition-all duration-200 ${isActive
                                        ? 'bg-green-500 text-white shadow-md'
                                        : 'text-white hover:text-gray-900 hover:bg-gray-100'
                                    }`
                                } >
                                    Employee List
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="progress" className={({ isActive }) =>
                                    `px-4 py-2 rounded-lg font-medium transition-all duration-200 ${isActive
                                        ? 'bg-green-500 text-white shadow-md'
                                        : 'text-white hover:text-gray-900 hover:bg-gray-100'
                                    }`
                                }
                                >
                                    Progress
                                </NavLink>
                            </li>

                        </>
                    }
                    {role === 'admin' & !roleLoading &&
                        <>
                            <li>
                                <NavLink to="all-employee" className={({ isActive }) =>
                                    `px-4 py-2 rounded-lg font-medium transition-all duration-200 ${isActive
                                        ? 'bg-green-500 text-white shadow-md'
                                        : 'text-white hover:text-gray-900 hover:bg-gray-100'
                                    }`
                                } >
                                    All Employee
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="payroll" className={({ isActive }) =>
                                    `px-4 py-2 rounded-lg font-medium transition-all duration-200 ${isActive
                                        ? 'bg-green-500 text-white shadow-md'
                                        : 'text-white hover:text-gray-900 hover:bg-gray-100'
                                    }`
                                }
                                >
                                    Payroll
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="publicMessage" className={({ isActive }) =>
                                    `px-4 py-2 rounded-lg font-medium transition-all duration-200 ${isActive
                                        ? 'bg-green-500 text-white shadow-md'
                                        : 'text-white hover:text-gray-900 hover:bg-gray-100'
                                    }`
                                }
                                >
                                    Public Message
                                </NavLink>
                            </li>

                        </>
                    }
                    <div className='border border-orange-400  lg:w-[150px] lg:mt-10 lg:p-5'>
                        
                        <div> 
                            <img src={user.photoURL} className='w-15 rounded-full' alt="" />
                        </div>
                        <div>
                            <h1 className='text-white'>User: {user.displayName}</h1>
                        </div>
                    </div>

                </ul>
            </div>
        </div>
    );
};

export default DashboardLayout;