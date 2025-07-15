import React from 'react';
import Navbar from '../../components/Navbar/Navbar';
import '../../index.css'
import Banner from './Banner/Banner';
import WhatWeDo from './WhatWeDo/WhatWeDo';
import ProjectCardSection from './WhatWeDo/ProjectCard/ProjectCardSection';
import ReviewSection from './ReviewSection/ReviewSection';
import FAQ from './FAQ/FAQ';
import Footer from './Footer/Footer';

const Home = () => {
    return (
        <div>
            
            <div><Banner/></div>
            <section>
                <div>
                    <WhatWeDo/>
                </div>
            </section>
            <section>
                <div>
                    <ProjectCardSection/>
                </div>
            </section>
            <section>
                <div>
                    <ReviewSection/>
                </div>
            </section>
            <section>
                <div>
                    <FAQ/>
                </div>
            </section>
            <div>
                <Footer></Footer>
            </div>
            
            
        </div>
    );
};

export default Home;