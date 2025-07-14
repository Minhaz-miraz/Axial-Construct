import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../../../hooks/useAxiosSecure';
import { Pencil, Trash2, ShieldCheck, UserPlus, Grid, List, Search, Filter, Users, DollarSign, Crown, AlertCircle } from 'lucide-react';

const AllEmployee = () => {
  const axiosSecure = useAxiosSecure();
  const [viewMode, setViewMode] = useState('table');
  const [editingSalaryId, setEditingSalaryId] = useState(null);
  const [salaryValue, setSalaryValue] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');

  const { data: allUsers = [], refetch, isLoading } = useQuery({
    queryKey: ['all-verified-users'],
    queryFn: async () => (await axiosSecure.get('/users/all-Employee')).data,
  });

  const filteredUsers = allUsers.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.designation.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    return matchesSearch && matchesRole;
  });

  const toggleView = () => setViewMode(viewMode === 'table' ? 'card' : 'table');

  const handleFire = async (id) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: 'This action will fire the employee',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, fire employee',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#6b7280'
    });
    
    if (result.isConfirmed) {
      try {
        await axiosSecure.patch(`/users/${id}/fire`, { fired: true });
        Swal.fire('Success!', 'Employee has been fired', 'success');
        refetch();
      } catch (error) {
        Swal.fire('Error!', 'Failed to fire employee', 'error');
      }
    }
  };

  const handleMakeHR = async (id) => {
    const result = await Swal.fire({
      title: 'Promote to HR?',
      text: 'This will give the employee HR privileges',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Yes, promote',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#059669',
      cancelButtonColor: '#6b7280'
    });

    if (result.isConfirmed) {
      try {
        await axiosSecure.patch(`/users/${id}/makeHR`, { role: 'HR' });
        Swal.fire('Success!', 'Employee promoted to HR', 'success');
        refetch();
      } catch (error) {
        Swal.fire('Error!', 'Failed to promote employee', 'error');
      }
    }
  };

  const handleSalarySave = async (id) => {
    const orig = allUsers.find((u) => u._id === id);
    if (Number(salaryValue) <= Number(orig.salary)) {
      return Swal.fire('Error', 'New salary must be higher than current salary', 'error');
    }
    
    try {
      await axiosSecure.patch(`/users/${id}/salary`, { salary: salaryValue });
      Swal.fire('Success!', 'Salary updated successfully', 'success');
      setEditingSalaryId(null);
      setSalaryValue('');
      refetch();
    } catch (error) {
      Swal.fire('Error!', 'Failed to update salary', 'error');
    }
  };

  const handleEditCancel = () => {
    setEditingSalaryId(null);
    setSalaryValue('');
  };

  const getRoleColor = (role) => {
    switch (role) {
      case 'HR': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'employee': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'admin': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="flex items-center gap-2">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="text-lg">Loading employees...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">Employee Management</h1>
                <p className="text-slate-600 mt-1">Manage your team members and their roles</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="bg-blue-50 rounded-lg px-3 py-2">
                <span className="text-sm font-medium text-blue-600">
                  {filteredUsers.length} Employee{filteredUsers.length !== 1 ? 's' : ''}
                </span>
              </div>
              <button
                onClick={toggleView}
                className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
              >
                {viewMode === 'table' ? <Grid className="h-4 w-4" /> : <List className="h-4 w-4" />}
                <span className="hidden sm:inline">
                  {viewMode === 'table' ? 'Card View' : 'Table View'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Filters Section */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search employees..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="sm:w-48">
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                <select
                  value={filterRole}
                  onChange={(e) => setFilterRole(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
                >
                  <option value="all">All Roles</option>
                  <option value="employee">Employee</option>
                  <option value="HR">HR</option>
                  
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        {viewMode === 'table' ? (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="text-left py-4 px-6 font-semibold text-slate-700">Employee</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-700">Role</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-700">Salary</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-700">Status</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-700">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredUsers.map((user) => (
                    <tr key={user._id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-4 px-6">
                        <div>
                          <div className="font-medium text-slate-900">{user.name}</div>
                          <div className="text-sm text-slate-500">{user.designation}</div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getRoleColor(user.role)}`}>
                          {user.role === 'HR' && <Crown className="h-3 w-3 mr-1" />}
                          {user.role}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          {editingSalaryId === user._id ? (
                            <div className="flex items-center gap-2">
                              <DollarSign className="h-4 w-4 text-slate-400" />
                              <input
                                type="number"
                                min={Number(user.salary) + 1}
                                value={salaryValue}
                                onChange={(e) => setSalaryValue(e.target.value)}
                                className="w-24 px-2 py-1 border border-slate-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              />
                              <button
                                onClick={() => handleSalarySave(user._id)}
                                className="p-1 text-green-600 hover:bg-green-50 rounded transition-colors"
                              >
                                <ShieldCheck className="h-4 w-4" />
                              </button>
                              <button
                                onClick={handleEditCancel}
                                className="p-1 text-slate-400 hover:bg-slate-50 rounded transition-colors"
                              >
                                ×
                              </button>
                            </div>
                          ) : (
                            <div className="flex items-center gap-2">
                              <DollarSign className="h-4 w-4 text-slate-400" />
                              <span className="font-medium">{user.salary}</span>
                              {!user.fired && (
                                <button
                                  onClick={() => {
                                    setEditingSalaryId(user._id);
                                    setSalaryValue(user.salary);
                                  }}
                                  className="p-1 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                                >
                                  <Pencil className="h-4 w-4" />
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        {user.fired ? (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 border border-red-200">
                            <AlertCircle className="h-3 w-3 mr-1" />
                            Fired
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 border border-green-200">
                            Active
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          {user.role === 'employee' && !user.fired && (
                            <button
                              onClick={() => handleMakeHR(user._id)}
                              className="flex items-center gap-1 px-3 py-1 text-sm bg-amber-100 text-amber-700 rounded-lg hover:bg-amber-200 transition-colors border border-amber-200"
                            >
                              <UserPlus className="h-3 w-3" />
                              <span className="hidden sm:inline">Make HR</span>
                            </button>
                          )}
                          {!user.fired && (
                            <button
                              onClick={() => handleFire(user._id)}
                              className="flex items-center gap-1 px-3 py-1 text-sm bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors border border-red-200"
                            >
                              <Trash2 className="h-3 w-3" />
                              <span className="hidden sm:inline">Fire</span>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredUsers.map((user) => (
              <div key={user._id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-slate-900 mb-1">{user.name}</h3>
                      <p className="text-sm text-slate-600">{user.designation}</p>
                    </div>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getRoleColor(user.role)}`}>
                      {user.role === 'HR' && <Crown className="h-3 w-3 mr-1" />}
                      {user.role}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Salary</span>
                      <div className="flex items-center gap-2">
                        {editingSalaryId === user._id ? (
                          <div className="flex items-center gap-2">
                            <DollarSign className="h-4 w-4 text-slate-400" />
                            <input
                              type="number"
                              min={Number(user.salary) + 1}
                              value={salaryValue}
                              onChange={(e) => setSalaryValue(e.target.value)}
                              className="w-20 px-2 py-1 border border-slate-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                            <button
                              onClick={() => handleSalarySave(user._id)}
                              className="p-1 text-green-600 hover:bg-green-50 rounded transition-colors"
                            >
                              <ShieldCheck className="h-4 w-4" />
                            </button>
                            <button
                              onClick={handleEditCancel}
                              className="p-1 text-slate-400 hover:bg-slate-50 rounded transition-colors"
                            >
                              ×
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <DollarSign className="h-4 w-4 text-slate-400" />
                            <span className="font-medium">{user.salary}</span>
                            {!user.fired && (
                              <button
                                onClick={() => {
                                  setEditingSalaryId(user._id);
                                  setSalaryValue(user.salary);
                                }}
                                className="p-1 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                              >
                                <Pencil className="h-4 w-4" />
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Status</span>
                      {user.fired ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 border border-red-200">
                          <AlertCircle className="h-3 w-3 mr-1" />
                          Fired
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 border border-green-200">
                          Active
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 bg-slate-50 border-t border-slate-200">
                  <div className="flex items-center justify-between gap-2">
                    {user.role === 'employee' && !user.fired && (
                      <button
                        onClick={() => handleMakeHR(user._id)}
                        className="flex items-center gap-2 px-3 py-2 text-sm bg-amber-100 text-amber-700 rounded-lg hover:bg-amber-200 transition-colors border border-amber-200 flex-1"
                      >
                        <UserPlus className="h-4 w-4" />
                        Make HR
                      </button>
                    )}
                    {!user.fired && (
                      <button
                        onClick={() => handleFire(user._id)}
                        className="flex items-center gap-2 px-3 py-2 text-sm bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors border border-red-200 flex-1"
                      >
                        <Trash2 className="h-4 w-4" />
                        Fire Employee
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredUsers.length === 0 && (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12 text-center">
            <Users className="h-12 w-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900 mb-2">No employees found</h3>
            <p className="text-slate-500">
              {searchTerm || filterRole !== 'all' 
                ? 'Try adjusting your search or filter criteria'
                : 'No employees have been added yet'
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllEmployee;