import React from 'react';
import Navbar from '../../components/Navbar/Navbar';
import '../../index.css'
import Banner from './Banner/Banner';
import WhatWeDo from './WhatWeDo/WhatWeDo';

const Home = () => {
    return (
        <div>
            
            <div><Banner/></div>
            <section>
                <div>
                    <WhatWeDo/>
                </div>
            </section>
            
        </div>
    );
};

export default Home;