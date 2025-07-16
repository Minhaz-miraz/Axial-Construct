import React, { useEffect, useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router';
import { useForm } from 'react-hook-form';
import useAuth from '../../hooks/useAuth';
import Swal from 'sweetalert2';
import axios from 'axios';
import useAxiosSecure from '../../hooks/useAxiosSecure'
const Register = () => {
    const [userGoogleData, setUserGoogleData] = useState({})
    const [showExtraForm, setShowExtraForm] = useState(false)
    const axiosSecure = useAxiosSecure()
    const [role, setRole] = useState('employee');
    const { createUser, setUser, loading, setLoading, signInWithGoogle, updateUserProfile } = useAuth()
    const [profilePic, setProfilePic] = useState('');
    const location = useLocation();
    const navigate = useNavigate();
    const from = location.state?.from || '/';

    const { register, handleSubmit, formState: { errors } } = useForm();



    console.log(role)

    const onSubmit = async (data) => {
        setLoading(true);
        const { email, password } = data;

        try {
            // Create user in Firebase
            const result = await createUser(email, password);

            if (result) {
                Swal.fire({
                    icon: "success",
                    title: '<p class="font-bold">Successfully Registered</p>',
                });

                // Prepare user data for database
                const userInfo = {
                    name: data.fullname,
                    email: data.email,
                    role: data.role,
                    designation: data.designation,
                    salary: data.salary,
                    verified: data.role === 'HR' ? true : false,
                    bank_account_no: data.bank_account_no,
                    fired: false
                };

                // Save user to database with proper error handling
                try {
                    const userRes = await axiosSecure.post('/user', userInfo);
                    console.log('User saved to database:', userRes.data);

                    // Update Firebase profile
                    const userProfile = {
                        displayName: data.fullname,
                        photoURL: profilePic
                    };

                    await updateUserProfile(userProfile);
                    console.log('Profile updated successfully');

                    // Set user data and navigate
                    setUser({
                        ...result?.user, displayName: data.fullname,
                        photoURL: profilePic
                    });
                    navigate(from);

                } catch (dbError) {
                    console.error('Database save error:', dbError);
                    Swal.fire({
                        icon: "error",
                        title: '<p class="font-bold">Failed to save user data</p>',
                        text: 'Account created but user data not saved to database'
                    });
                }
            }
        } catch (error) {
            console.error('Registration error:', error);
            Swal.fire({
                icon: "warning",
                title: '<p class="font-bold">Registration failed</p>',
            });
        } finally {
            setLoading(false);
        }
    };

    // Fixed Google login handler
    const handleGoogleLogin = async () => {
        try {
            const res = await signInWithGoogle();
            const googleUser = res.user;
            setUserGoogleData({
                name: googleUser.displayName,
                email: googleUser.email,
                photo: googleUser.photoURL,
            });
            setShowExtraForm(true);
        } catch (error) {
            console.error('Google Sign-in Error:', error);
            Swal.fire({
                icon: "error",
                title: "Google Sign-in Failed",
                text: error.message
            });
        }
    };

    // Fixed Google submit handler
    const handleGoogleSubmit = async (extraData) => {
        try {
            const finalUser = {
                ...userGoogleData,
                ...extraData,
                verified: extraData.role === 'HR' ? true : false,
                fired: false
            };

            const response = await axiosSecure.post('/user', finalUser);
            console.log('Google user saved:', response.data);

            Swal.fire("Success", "Account created!", "success");
            setShowExtraForm(false);
            navigate(from);

        } catch (err) {
            console.error('Google user save error:', err);
            Swal.fire("Error", "Could not save user data", "error");
        }
    };

    ;
    // upload img to imgbb
    const handleImageUpload = async (e) => {
        const image = e.target.files[0];
        console.log('upload image in reg form:', image)

        const formData = new FormData();
        formData.append('image', image);


        const imagUploadUrl = ` https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_upload_key}`
        const res = await axios.post(imagUploadUrl, formData)
        setProfilePic(res.data.data.url);
    }

    return (
        <div className="min-h-screen flex flex-col md:flex-row font-sans">
            {/* Left Side: Image Panel (Desktop Only) */}
            <div className="hidden md:flex flex-col justify-center items-center w-full md:w-1/2 bg-gradient-to-br from-purple-600 to-red-500 text-white px-10">
                <div className="text-center space-y-4">
                    <h3 className="text-3xl font-bold">Already Have an Account?</h3>
                    <NavLink
                        to="/login"
                        className="bg-white text-purple-600 font-semibold px-6 py-2 rounded-full shadow hover:bg-black hover:text-white transition animate-bounce"
                    >
                        Login
                    </NavLink>
                </div>
            </div>

            {/* Right Side: Register Form */}
            <div className="w-full md:w-1/2 flex flex-col justify-center items-center px-6 py-10 bg-white">
                <div className="w-full max-w-xl bg-base-100 shadow-xl p-6 rounded-lg">
                    <h2 className="text-3xl font-bold text-center text-gray-800 mb-1">Create Your Account</h2>
                    <p className="text-center text-gray-500 mb-4">Create using social networks or email</p>

                    {/* Social Login */}
                    <div className="flex justify-center mb-6">
                        <button
                            onClick={handleGoogleLogin}
                            className="btn btn-outline btn-accent w-full md:w-2/3"
                        >
                            Continue with Google
                        </button>
                    </div>

                    {/* Divider */}
                    <div className="divider">OR</div>

                    {/* Form Start */}
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        {/* Full Name */}
                        <div>
                            <label className="label">Full Name</label>
                            <input
                                type="text"
                                placeholder="Your full name"
                                {...register("fullname", { required: "Full name is required" })}
                                className="input input-bordered w-full"
                            />
                            {errors.fullname && <p className="text-red-500 text-sm">{errors.fullname.message}</p>}
                        </div>

                        {/* Email */}
                        <div>
                            <label className="label">Email</label>
                            <input
                                type="email"
                                placeholder="Your email"
                                {...register("email", { required: "Email is required" })}
                                className="input input-bordered w-full"
                            />
                            {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
                        </div>

                        {/* Upload Photo */}
                        <div>
                            <label className="label">Upload Photo</label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageUpload}
                                className="file-input file-input-bordered w-full"
                            />
                            {/* Show preview if image is uploaded */}
                            {profilePic && (
                                <div className="mt-2">
                                    <img src={profilePic} alt="Preview" className="w-20 h-20 object-cover rounded" />
                                </div>
                            )}
                        </div>

                        {/* Role Dropdown */}
                        <div>
                            <label className="label">Role</label>
                            <select
                                className="select select-bordered w-full"
                                {...register("role", { required: "Role is required" })}
                                onChange={(e) => setRole(e.target.value)}
                            >
                                <option value="employee">select</option>
                                <option value="employee">Employee</option>
                                <option value="HR">HR</option>
                            </select>
                            {errors.role && <p className="text-red-500 text-sm">{errors.role.message}</p>}
                        </div>

                        {/* Designation (Only if role is Employee) */}
                        {role === "employee" && (
                            <div>
                                <label className="label">Designation</label>
                                <select
                                    className="select select-bordered w-full"
                                    {...register("designation", { required: "Designation is required" })}
                                >
                                    <option value="Managing Director">Managing Director</option>
                                    <option value="Sales Executive">Sales Executive</option>
                                    <option value="Digital Marketer">Digital Marketer</option>
                                    <option value="Logistics">Logistics</option>
                                    <option value="Junior Engineer">Junior Engineer</option>
                                </select>
                                {errors.designation && (
                                    <p className="text-red-500 text-sm">{errors.designation.message}</p>
                                )}
                            </div>
                        )}

                        {/* Bank Account */}
                        <div>
                            <label className="label">Bank Account No</label>
                            <input
                                type="text"
                                placeholder="Account number"
                                {...register("bank_account_no", { required: "Bank account number is required" })}
                                className="input input-bordered w-full"
                            />
                            {errors.bank_account_no && (
                                <p className="text-red-500 text-sm">{errors.bank_account_no.message}</p>
                            )}
                        </div>

                        {/* Salary */}
                        <div>
                            <label className="label">Salary</label>
                            <input
                                type="number"
                                placeholder="Salary"
                                {...register("salary", { required: "Salary is required" })}
                                className="input input-bordered w-full"
                            />
                            {errors.salary && <p className="text-red-500 text-sm">{errors.salary.message}</p>}
                        </div>

                        {/* Password */}
                        <div>
                            <label className="label">Password</label>
                            <input
                                type="password"
                                placeholder="Password"
                                {...register("password", {
                                    required: "Password is required",
                                    minLength: { value: 6, message: "Must be at least 6 characters" },
                                    validate: {
                                        hasUpper: (value) =>
                                            /[A-Z]/.test(value) || "Must contain at least one capital letter",
                                        hasSpecial: (value) =>
                                            /[!@#$%^&*(),.?":{}|<>]/.test(value) ||
                                            "Must contain at least one special character"
                                    }
                                })}
                                className="input input-bordered w-full"
                            />
                            {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
                        </div>
                        {showExtraForm && (
                            <Modal onClose={() => setShowExtraForm(false)}>
                                <form onSubmit={handleSubmit(handleGoogleSubmit)}>
                                    {/* Include extra fields like role, salary, etc. */}
                                    <label className="label">Role</label>
                                    <select
                                        className="select select-bordered w-full"
                                        {...register("role", { required: "Role is required" })}
                                        onChange={(e) => setRole(e.target.value)}
                                    >
                                        <option value="employee">Employee</option>

                                    </select>
                                    {errors.role && <p className="text-red-500 text-sm">{errors.role.message}</p>}


                                    {/* Designation (Only if role is Employee) */}
                                    {role === "employee" && (
                                        <div>
                                            <label className="label">Designation</label>
                                            <select
                                                className="select select-bordered w-full"
                                                {...register("designation", { required: "Designation is required" })}
                                            >
                                                <option value="select">select</option>
                                                <option value="Managing Director">Managing Director</option>
                                                <option value="Sales Executive">Sales Executive</option>
                                                <option value="Digital Marketer">Digital Marketer</option>
                                                <option value="Logistics">Logistics</option>
                                                <option value="Junior Engineer">Junior Engineer</option>
                                            </select>
                                            {errors.designation && (
                                                <p className="text-red-500 text-sm">{errors.designation.message}</p>
                                            )}
                                        </div>
                                    )}

                                    {/* Bank Account */}
                                    <div>
                                        <label className="label">Bank Account No</label>
                                        <input
                                            type="text"
                                            placeholder="Account number"
                                            {...register("bank_account_no", { required: "Bank account number is required" })}
                                            className="input input-bordered w-full"
                                        />
                                        {errors.bank_account_no && (
                                            <p className="text-red-500 text-sm">{errors.bank_account_no.message}</p>
                                        )}
                                    </div>

                                    {/* Salary */}
                                    <div>
                                        <label className="label">Salary</label>
                                        <input
                                            type="number"
                                            placeholder="Salary"
                                            {...register("salary", { required: "Salary is required" })}
                                            className="input input-bordered w-full"
                                        />
                                        {errors.salary && <p className="text-red-500 text-sm">{errors.salary.message}</p>}
                                    </div>
                                    {/* Add more fields as needed */}
                                    <button type="submit" className="btn btn-primary">Complete Registration</button>
                                </form>
                            </Modal>
                        )}

                        {/* Submit */}
                        <button type="submit" className="btn btn-primary w-full">
                            Register
                        </button>
                    </form>
                </div>
            </div>
        </div >
    );
};

export default Register;