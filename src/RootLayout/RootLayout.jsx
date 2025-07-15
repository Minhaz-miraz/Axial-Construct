import React from 'react';
import Navbar from '../components/Navbar/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Pages/Home/Footer/Footer';

const RootLayout = () => {
    return (
        <div>
            <div className='sticky top-0 z-10'><Navbar /></div>

            <section>
                <div>
                    <Outlet></Outlet>
                </div>
            </section>

            <section>
                <div>
                    <Footer />
                </div>
            </section>

        </div>
    );
};

export default RootLayout;