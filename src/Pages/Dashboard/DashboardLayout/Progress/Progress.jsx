import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../../hooks/useAxiosSecure';
import CountUp from 'react-countup';


const Progress = () => {
  const axiosSecure = useAxiosSecure();
  const { register, watch } = useForm();
  const [filteredWorks, setFilteredWorks] = useState([]);

  const { data: workRecords = [] } = useQuery({
    queryKey: ['all-works'],
    queryFn: async () => {
      const res = await axiosSecure.get('/worksheet/all');
      return res.data;
    },
  });

  const employeeNames = [...new Set(workRecords.map(w => w.fullName))];

  const selectedName = watch('name') || '';
  const selectedMonth = watch('month') || '';

  useEffect(() => {
    const filterByMonth = (dateStr) => {
      const date = new Date(dateStr);
      return date.toLocaleString('default', { month: 'long' });
    };

    const filtered = workRecords.filter(item => {
      const monthMatch = selectedMonth ? filterByMonth(item.work_month) === selectedMonth : true;
      const nameMatch = selectedName ? item.fullName === selectedName : true;
      return monthMatch && nameMatch;
    });

    setFilteredWorks(filtered);
  }, [workRecords, selectedName, selectedMonth]);
  const totalHours = filteredWorks.reduce((sum, work) => sum + parseFloat(work.hours), 0);
console.log(totalHours)

  return (
    <div className="p-4 max-w-7xl mx-auto w-full lg:w-full">
      <h2 className="text-2xl font-bold mb-4">Progress Records</h2>
      <div className="flex gap-4 mb-6 lg:gap-10">
        <div><h1 className='font-semibold'>Search by Employee's Name/ Work Month:</h1></div>
      </div>
      <div className="flex gap-4 mb-6">
        <select {...register('name')} className="select select-bordered">
          <option value="">All Employees</option>
          {employeeNames.map((name, idx) => (
            <option key={idx} value={name}>{name}</option>
          ))}
        </select>

        <select {...register('month')} className="select select-bordered">
          <option value="">All Months</option>
          {Array.from({ length: 12 }, (_, i) => (
            <option key={i} value={new Date(0, i).toLocaleString('default', { month: 'long' })}>
              {new Date(0, i).toLocaleString('default', { month: 'long' })}
            </option>
          ))}
        </select>
      </div>
      
  {selectedName && 
  <div className="text-2xl font-bold text-center my-4">Total Hours: 
  <CountUp end={totalHours} duration={2} decimals={1} /> in {selectedMonth}
</div>}


      <div className="overflow-x-auto">
        <table className="table w-full">
             
          <thead>
            <tr className='bg-green-400 text-md'>
              <th>Name</th>
              <th>Email</th>
              <th>Task</th>
              <th>Hours</th>
              <th>Date</th>
            </tr>
          </thead>
          


          <tbody>
            {filteredWorks.map(item => (
              <tr key={item._id}>
                <td>{item.fullName}</td>
                <td>{item.email}</td>
                <td>{item.task}</td>
                <td>{item.hours}</td>
                <td>{new Date(item.date).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Progress;
