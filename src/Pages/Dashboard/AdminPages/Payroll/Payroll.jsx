import React from 'react';
import { useQuery } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../../../hooks/useAxiosSecure';

const Payroll = () => {
  const axiosSecure = useAxiosSecure();

  const { data: payrolls = [], refetch, isLoading } = useQuery({
    queryKey: ['payrolls'],
    queryFn: async () => {
      const res = await axiosSecure.get('/payroll');
      return res.data;
    },
  });

  const handlePay = async (id) => {
    const confirm = await Swal.fire({
      title: 'Confirm Payment',
      text: 'Are you sure you want to process this payment?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Yes, Pay Now',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#3b82f6',
      cancelButtonColor: '#ef4444',
    });
    
    if (!confirm.isConfirmed) return;

    try {
      await axiosSecure.patch(`/payroll/${id}/pay`);
      Swal.fire({
        title: 'Payment Successful!',
        text: 'Payment has been recorded successfully.',
        icon: 'success',
        confirmButtonColor: '#10b981',
      });
      refetch();
    } catch (err) {
      console.error(err);
      Swal.fire({
        title: 'Payment Failed',
        text: 'Could not process payment. Please try again.',
        icon: 'error',
        confirmButtonColor: '#ef4444',
      });
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const getStatusBadge = (status) => {
    if (status === 'paid') {
      return (
        <span className="badge badge-success badge-xs sm:badge-sm gap-1">
          <svg className="w-2 h-2 sm:w-3 sm:h-3" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
          <span className="hidden sm:inline">Paid</span>
          <span className="sm:hidden">✓</span>
        </span>
      );
    }
    return (
      <span className="badge badge-warning badge-xs sm:badge-sm gap-1">
        <svg className="w-2 h-2 sm:w-3 sm:h-3" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
        </svg>
        <span className="hidden sm:inline">Pending</span>
        <span className="sm:hidden">⏳</span>
      </span>
    );
  };

  if (isLoading) {
    return (
      <div className="p-3 sm:p-4 lg:p-6 w-full max-w-7xl mx-auto">
        <div className="animate-pulse">
          <div className="h-6 sm:h-8 bg-gray-200 rounded w-48 sm:w-64 mb-4 sm:mb-6"></div>
          <div className="space-y-3 sm:space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-12 sm:h-16 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-3 sm:p-4 lg:p-6 w-full max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="mb-4 sm:mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">Payroll Management</h1>
            <p className="text-sm sm:text-base text-gray-600 mt-1">Process employee payments and manage payroll approvals</p>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="stats shadow-sm">
              <div className="stat px-2 sm:px-4 py-1 sm:py-2">
                <div className="stat-title text-xs">Total Employees</div>
                <div className="stat-value text-sm sm:text-lg">{payrolls.length}</div>
              </div>
              <div className="stat px-2 sm:px-4 py-1 sm:py-2">
                <div className="stat-title text-xs">Pending Payments</div>
                <div className="stat-value text-sm sm:text-lg text-warning">
                  {payrolls.filter(p => p.status !== 'paid').length}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body p-0">
          <div className="overflow-x-auto">
            <table className="table table-zebra w-full">
              <thead className="bg-base-200">
                <tr>
                  <th className="font-semibold text-base-content text-xs sm:text-sm">
                    <div className="flex items-center gap-1 sm:gap-2">
                      <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                      </svg>
                      <span className="hidden sm:inline">Employee Name</span>
                      <span className="sm:hidden">Name</span>
                    </div>
                  </th>
                  <th className="font-semibold text-base-content text-xs sm:text-sm">
                    <div className="flex items-center gap-1 sm:gap-2">
                      <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                      </svg>
                      Salary
                    </div>
                  </th>
                  <th className="font-semibold text-base-content text-xs sm:text-sm">
                    <div className="flex items-center gap-1 sm:gap-2">
                      <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                      </svg>
                      Period
                    </div>
                  </th>
                  <th className="font-semibold text-base-content text-xs sm:text-sm">
                    <div className="flex items-center gap-1 sm:gap-2">
                      <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                      </svg>
                      Status
                    </div>
                  </th>
                  <th className="font-semibold text-base-content text-xs sm:text-sm">
                    <span className="hidden sm:inline">Payment Date</span>
                    <span className="sm:hidden">Date</span>
                  </th>
                  <th className="font-semibold text-base-content text-center text-xs sm:text-sm">Actions</th>
                </tr>
              </thead>
              <tbody>
                {payrolls.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center py-6 sm:py-8">
                      <div className="flex flex-col items-center gap-2">
                        <svg className="w-8 h-8 sm:w-12 sm:h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <p className="text-sm sm:text-base text-gray-500">No payroll records found</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  payrolls.map((payroll) => (
                    <tr key={payroll._id} className="hover:bg-base-200/50 transition-colors">
                      <td className="py-2 sm:py-3">
                        <div className="flex items-center gap-2 sm:gap-3">
                          <div className="avatar placeholder">
                            <div className="bg-neutral-focus text-neutral-content rounded-full w-6 h-6 sm:w-8 sm:h-8">
                              <span className="text-xs font-semibold">
                                {payroll.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                              </span>
                            </div>
                          </div>
                          <div className="font-medium text-gray-900 text-sm sm:text-base truncate max-w-[120px] sm:max-w-none">
                            {payroll.name}
                          </div>
                        </div>
                      </td>
                      <td className="py-2 sm:py-3">
                        <div className="font-semibold text-gray-900 text-sm sm:text-base">
                          {formatCurrency(payroll.salary)}
                        </div>
                      </td>
                      <td className="py-2 sm:py-3">
                        <div className="text-xs sm:text-sm">
                          <div className="font-medium">{payroll.month}</div>
                          <div className="text-gray-500">{payroll.year}</div>
                        </div>
                      </td>
                      <td className="py-2 sm:py-3">
                        {getStatusBadge(payroll.status)}
                      </td>
                      <td className="py-2 sm:py-3">
                        <div className="text-xs sm:text-sm">
                          {payroll.status === 'paid' ? (
                            <div className="flex items-center gap-1">
                              <svg className="w-3 h-3 sm:w-4 sm:h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                              </svg>
                              <span className="truncate">
                                {new Date(payroll.paymentDate).toLocaleDateString()}
                              </span>
                            </div>
                          ) : (
                            <span className="text-gray-400 italic">Not paid yet</span>
                          )}
                        </div>
                      </td>
                      <td className="text-center py-2 sm:py-3">
                        <button
                          className={`btn btn-xs sm:btn-sm gap-1 sm:gap-2 ${
                            payroll.status === 'paid' 
                              ? 'btn-success btn-disabled' 
                              : 'btn-primary hover:btn-primary-focus'
                          }`}
                          onClick={() => handlePay(payroll._id)}
                          disabled={payroll.status === 'paid'}
                        >
                          {payroll.status === 'paid' ? (
                            <>
                              <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                              <span className="hidden sm:inline">Paid</span>
                              <span className="sm:hidden">✓</span>
                            </>
                          ) : (
                            <>
                              <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" />
                              </svg>
                              <span className="hidden sm:inline">Process Payment</span>
                              <span className="sm:hidden">Pay</span>
                            </>
                          )}
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Footer Stats */}
      {payrolls.length > 0 && (
        <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 sm:gap-0 text-xs sm:text-sm text-gray-600">
          <div>
            Showing {payrolls.length} employee{payrolls.length !== 1 ? 's' : ''}
          </div>
          <div>
            Total Pending: {formatCurrency(
              payrolls
                .filter(p => p.status !== 'paid')
                .reduce((sum, p) => sum + p.salary, 0)
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Payroll;