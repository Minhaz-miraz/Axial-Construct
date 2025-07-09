import React from 'react';

const Banner = () => {
    return (
        <div>
            <div className="relative h-screen">
                {/* Background Image */}
                <img
                    src="https://i.postimg.cc/ZRFvQCJj/pexels-heyho-7750141.jpg"
                    className='w-full h-full object-cover'
                    alt="Hero Background"
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-[rgba(0,0,0,0.6)]"></div>

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-4">
                    <h1 className='text-3xl font-semibold'>Discover Path with </h1>

                    <p className="text-xl mb-8 max-w-2xl opacity-90">
                        Looking for a new job can be both exciting and daunting. Navigating the job market involves exploring various avenues, including online job boards.
                    </p>

                    {/* Search Form */}
                    <div className="bg-white rounded-lg p-4 flex flex-col md:flex-row gap-4 w-full max-w-3xl">
                        <div className="flex-1">
                            <label className="block text-gray-700 text-sm font-medium mb-2">Location</label>
                            <select className="w-full p-3 border border-gray-300 rounded-lg text-gray-700">
                                <option>Select Location</option>
                            </select>
                        </div>

                        <div className="flex-1">
                            <label className="block text-gray-700 text-sm font-medium mb-2">Job Type</label>
                            <select className="w-full p-3 border border-gray-300 rounded-lg text-gray-700">
                                <option>Select Job Type</option>
                            </select>
                        </div>

                        <div className="flex items-end">
                            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-medium transition-colors">
                                🔍 Search Job
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            
        </div>
    );
};

export default Banner;