import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import useAuth from '../../../hooks/useAuth';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import useRole from '../../../hooks/useRole';
import Swal from 'sweetalert2';

const Worksheet = () => {
  const {role}= useRole()

  const axiosSecure = useAxiosSecure()
    const {user} = useAuth()
    
    
  const [editData, setEditData] = useState({});
  const [showModal, setShowModal] = useState(false);
  const { register, handleSubmit, reset, watch, setValue } = useForm({
    defaultValues: {
      task: 'select',
      hours: '',
      date: new Date(),
    },
  });

  const { data: works = [], refetch } = useQuery({
    queryKey: ['worksheet', user?.email],
     enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(`/worksheet?email=${user.email}`);
      return res.data.reverse();
    },
   
  });
  console.log(works)
  

  const onSubmit = async (data) => {
    const newEntry = {
       ...data,
       email: user.email,
       fullName:role.name
,
       work_month:watch('date')
       };
    try {
      await axiosSecure.post('/worksheet', newEntry);
      refetch();
      reset({ task: 'select', hours: '', date: new Date() });
    } catch (err) {
      console.error('Add error:', err);
    }
  };

  const handleDelete = async (id) => {
    
    const confirm = await Swal.fire({
      title: "Deactivate this rider?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, deactivate",
      cancelButtonText: "Cancel",
    });

    if (!confirm.isConfirmed) return;
    
    try {
      await axiosSecure.delete(`/worksheet/${id}`);
      refetch();
    } catch (err) {
      console.error('Delete error:', err);
    }
  };

  const openEditModal = (data) => {
    setEditData(data);
    setShowModal(true);
  };
  

  const handleUpdate = async (editData) => {
    console.log(editData)
    
    try {
     const id = editData._id
     console.log(id)
      const response = await axiosSecure.patch(`/worksheet/${id}`, editData);
      console.log(response)
      refetch();
      setShowModal(false);
      setEditData(null);
    } catch (err) {
      console.error('Update error:', err);
    }
    
  };

  return (
    <div className="p-4 max-w-6xl mx-auto">
      {/* Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-wrap md:flex-nowrap gap-4 items-end mb-6"
      >
        <div className="flex flex-col">
          <label className="label">Task</label>
          <select
            {...register('task')}
            className="select select-bordered"
          >
            <option defaultValue='select'>Select</option>
            <option>Sales</option>
            <option>Support</option>
            <option>Content</option>
            <option>Paper-work</option>
            <option>Development</option>
            <option>Research</option>
          </select>
        </div>
        <div className="flex flex-col">
          <label className="label">Hours Worked</label>
          <input
            type="number"
            {...register('hours', { required: true })}
            className="input input-bordered"
          />
        </div>
        <div className="flex flex-col">
          <label className="label">Date</label>
          <DatePicker
            selected={watch('date')}
            onChange={(date) => setValue('date', date)}
            className="input input-bordered"
          />
          
        </div>
        <button type="submit" className="btn btn-primary">Submit</button>
      </form>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="table w-full">
          <thead>
            <tr>
              <th>Task</th>
              <th>Hours</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {works.map((item) => (
              <tr key={item._id}>
                <td>{item.task}</td>
                <td>{item.hours}</td>
                <td>{new Date(item.date).toLocaleDateString()}</td>
                <td className="space-x-2">
                  <button onClick={() => openEditModal(item)} className="btn btn-xs btn-info">Edit</button>
                  <button onClick={() => handleDelete(item._id)} className="btn btn-xs btn-error">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow w-full max-w-md">
            <h3 className="text-lg font-bold mb-4">Edit Task</h3>
            <div className="space-y-3">
              <select
                value={editData.task}
                onChange={(e) => setEditData({ ...editData, task: e.target.value })}
                className="select select-bordered w-full"
              >
                <option>Sales</option>
                <option>Support</option>
                <option>Content</option>
                <option>Paper-work</option>
                <option>Development</option>
                <option>Research</option>
              </select>
              <input
                type="number"
                value={editData.hours}
                onChange={(e) => setEditData({ ...editData, hours: e.target.value })}
                className="input input-bordered w-full"
              />
              <DatePicker
                selected={new Date(editData.date)}
                onChange={(date) => setEditData({ ...editData, date })}
                className="input input-bordered w-full"
              />
            </div>
            <div className="flex justify-end mt-4 gap-2">
              <button onClick={() => setShowModal(false)} className="btn btn-ghost">Cancel</button>
              <button onClick={()=>handleUpdate(editData)} className="btn btn-success">Update</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Worksheet;
