import React from 'react';
import useAuth from './useAuth';
import useAxiosSecure from './useAxiosSecure';
import { useQuery } from '@tanstack/react-query';

const useRole = () => {
    const {user,loading: authLoading}=useAuth();
    console.log(user,authLoading)
 const axiosSecure = useAxiosSecure()
    
 const {
        data: role = {},
        isLoading: roleLoading,
        refetch,
    } = useQuery({
        queryKey: ['userRole', user?.email],
        enabled: !authLoading && !!user?.email,
        queryFn: async () => {
            const res = await axiosSecure.get(`/users/${user.email}/role`);
            // console.log(res.data)
            return res.data.role;
        },
    });

    return { role, roleLoading: authLoading || roleLoading, refetch };
    ;
};

export default useRole;