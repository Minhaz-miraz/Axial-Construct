import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useQuery } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../../../hooks/useAxiosSecure';
import { NavLink } from 'react-router';

const EmployeeList = () => {
  const axiosSecure = useAxiosSecure();
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const { register, handleSubmit } = useForm();

  const { data: employees = [], refetch } = useQuery({
    queryKey: ['employees'],
    queryFn: async () => {
      const res = await axiosSecure.get('/users/employeeList');
      return res.data;
    },
  });
  const { data: payroll = [] } = useQuery({
    queryKey: ['payroll'],
    queryFn: async () => {
      const res = await axiosSecure.get(`/payroll/employeeId?=${selectedEmployee._id}`);
      return res.data;
    },
  });
  console.log(employees)

  const handleVerifyToggle = async (employee) => {
    try {
      const updated = await axiosSecure.patch(`/users/${employee._id}/verify`,
         { verified: !employee.verified  });
      if (updated.data.modifiedCount > 0) {
        refetch();
        Swal.fire('Success', 'Verification status updated.', 'success');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const onSubmitPay = async (formData) => {
    
    try {
      const payData = {
        employeeId: selectedEmployee._id,
        name: selectedEmployee.name,
        email: selectedEmployee.email,
        salary: selectedEmployee.salary,
        month: formData.month,
        year: formData.year,
        status: 'pending',
      };
      await axiosSecure.post('/payroll', payData);
      setShowModal(false);
      Swal.fire('Success', 'Payment request submitted.', 'success');
    } catch (err) {
      console.error('Payment error:', err);
    }
  };

  return (
    <div className="overflow-x-auto p-4 max-w-7xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Employee List</h2>
      <table className="table w-full">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Verified</th>
            <th>Bank Account</th>
            <th>Salary</th>
            <th>Pay</th>
            <th>Details</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp._id}>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>
                <button onClick={() => handleVerifyToggle(emp)}  className="btn btn-xs">
                  {emp.verified ? '✅' : '❌'}
                </button>
              </td>
              <td>{emp.bank_account_no}</td>
              <td>{emp.salary}</td>
              <td>
                <button
                  onClick={() => {
                    setSelectedEmployee(emp);
                    setShowModal(true);
                  }}
                  className="btn btn-xs btn-primary"
                  disabled={employees.verified==='false' }
                >
                  Pay
                </button>
              </td>
              <td>
                <NavLink to={`employee-details/${emp._id}`} className="btn btn-xs btn-info">View</NavLink>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-lg w-full max-w-md">
            <h3 className="text-lg font-bold mb-4">Pay {selectedEmployee.name}</h3>
            <form onSubmit={handleSubmit(onSubmitPay)} className="space-y-4">
              <div>
                <label className="label">Salary</label>
                <input
                  type="text"
                  value={selectedEmployee.salary}
                  readOnly
                  className="input input-bordered w-full"
                />
              </div>
              <div>
                <label className="label">Month</label>
                <input
                  type="text"
                  {...register('month', { required: true })}
                  placeholder="e.g. July"
                  className="input input-bordered w-full"
                />
              </div>
              <div>
                <label className="label">Year</label>
                <input
                  type="number"
                  {...register('year', { required: true })}
                  placeholder="e.g. 2025"
                  className="input input-bordered w-full"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setShowModal(false)} className="btn btn-ghost">Cancel</button>
                <button type="submit" className="btn btn-success">Submit</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeList;
