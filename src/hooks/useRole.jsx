import React from 'react';
import useAuth from './useAuth';

const useRole = () => {
    const {user}=useAuth()
    return (
        <div>
            
        </div>
    );
};

export default useRole;