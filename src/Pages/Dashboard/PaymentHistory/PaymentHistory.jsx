import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import useAuth from '../../../hooks/useAuth';
// authorized axios

const PaymentHistory = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const { data: payments = [], isLoading, isError } = useQuery(
    ['paymentHistory', user?.email],
    async () => {
      const res = await axiosSecure.get(`/payroll/employee/${user.email}`);
      return res.data;
    },
    { enabled: !!user?.email }
  );

  // Sort earliest first
  payments.sort((a, b) => {
    const da = new Date(`${a.year}-${a.month}-01`);
    const db = new Date(`${b.year}-${b.month}-01`);
    return da - db;
  });

  // Pagination state
  const [pageIndex, setPageIndex] = useState(0);
  const pageSize = 5;
  const pageCount = Math.ceil(payments.length / pageSize);

  const pageData = payments.slice(pageIndex * pageSize, (pageIndex + 1) * pageSize);

  if (isLoading) return <p>Loading payment history...</p>;
  if (isError)   return <p>Error loading payment history.</p>;
  if (!payments.length) return <p>No payment history available.</p>;

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Payment History</h2>
      <div className="overflow-x-auto">
        <table className="table w-full bg-white shadow rounded-lg">
          <thead>
            <tr className="bg-gray-100">
              <th>Month</th>
              <th>Year</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {pageData.map((p) => (
              <tr key={p._id}>
                <td className="capitalize">{p.month}</td>
                <td>{p.year}</td>
                <td>${Number(p.salary).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {payments.length > pageSize && (
        <div className="flex justify-center items-center gap-2 mt-4">
          <button
            className="btn btn-sm btn-outline"
            onClick={() => setPageIndex((prev) => Math.max(prev - 1, 0))}
            disabled={pageIndex === 0}
          >
            Previous
          </button>
          <span className="px-2">
            {pageIndex + 1} / {pageCount}
          </span>
          <button
            className="btn btn-sm btn-outline"
            onClick={() => setPageIndex((prev) => Math.min(prev + 1, pageCount - 1))}
            disabled={pageIndex === pageCount - 1}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default PaymentHistory;
