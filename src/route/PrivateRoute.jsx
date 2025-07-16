import React from 'react';
import useAuth from '../hooks/useAuth';
import { Navigate, useLocation } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../hooks/useAxiosSecure';

const PrivateRoute = ({ children }) => {
    const axiosSecure = useAxiosSecure()
    const { user, loading } = useAuth();
    console.log(user.email)
    const location = useLocation();
    const { data: users = [] } = useQuery({
    queryKey: ['employeePayroll'],
    queryFn: async () => {
      const res = await axiosSecure.get(`/user/${user.email}/isfired`);
      console.log(users)
      return res.data;
    },
    
  });


    if (loading) {
        return <span className="loading loading-spinner loading-xl"></span>
    }
if(users.fired){
    console.log()
    return <Navigate to="/login"></Navigate>
}
    if (!user) {
        return <Navigate state={{ from: location.pathname }} to="/login"></Navigate>
    }

    return children;
};

export default PrivateRoute;