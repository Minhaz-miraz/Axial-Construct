import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useLocation, useNavigate } from 'react-router';
import useAuth from '../../hooks/useAuth';
import Swal from 'sweetalert2';
;

const Login = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const { logIn, setUser, loading, setLoading } = useAuth();
    const [error,setError] = useState('')
   const location = useLocation();
    const navigate = useNavigate();
    const from = location.state?.from || '/';

    const onSubmit = async (data) => {
        setLoading(true)
        const { email, password } = data;
        logIn(email, password)
            .then(res => {
                if (res) {
                    setError('')
                    Swal.fire({
                        icon: "success",
                        title:
                            '<p class="font-bold">Successfully Logged in</p>',
                    });
                }
                setUser(res.user)
                navigate(from)
            }
        )
            .catch(error=>{
                setError(error.message)
                Swal.fire({
                        icon: "warning",
                        title:
                            '<p class="font-bold"> Login failed</p>',
                    });

            })

    };
     useEffect(() => {
            if (loading) {
                let timerInterval;
                Swal.fire({
                    title: "wait few moment!",
                    
                    timer: 2000,
                    timerProgressBar: true,
                    didOpen: () => {
                        Swal.showLoading();
                        const timer = Swal.getPopup().querySelector("b");
                        timerInterval = setInterval(() => {
                            timer.textContent = `${Swal.getTimerLeft()}`;
                        }, 100);
                    },
                    willClose: () => {
                        clearInterval(timerInterval);
                    }
                });
            }
    
        }, [loading]);
    const handleGoogleLogin = async () => {
        
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white shadow-md p-8 rounded-lg w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    {/* Email */}
                    <div>
                        <label className="label">Email</label>
                        <input
                            type="email"
                            placeholder="Email"
                            {...register('email', { required: 'Email is required' })}
                            className="input input-bordered w-full"
                        />
                        {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
                    </div>

                    {/* Password */}
                    <div>
                        <label className="label">Password</label>
                        <input
                            type="password"
                            placeholder="Password"
                            {...register('password', { required: 'Password is required' })}
                            className="input input-bordered w-full"
                        />
                        {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
                    </div>

                    {/* Firebase Error */}


                    <button type="submit" className="btn btn-primary w-full">Login</button>

                    <div className="divider">OR</div>

                    <button type="button" onClick={handleGoogleLogin} className="btn btn-outline w-full">
                        Continue with Google
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;
