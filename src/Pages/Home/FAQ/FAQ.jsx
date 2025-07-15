import React from 'react';
import { NavLink } from 'react-router';

const FAQ = () => {
    return (
        <div className='flex flex-col lg:flex-row md:flex-row  max-w-7xl mx-auto my-20'> 
            {/* left-faq */}
            <div>
                <div className="collapse collapse-plus bg-base-100 border border-base-300">
  <input type="radio" name="my-accordion-3" defaultChecked />
  <div className="collapse-title font-semibold">Where is Company Located?</div>
  <div className="collapse-content text-sm">110/A,New California</div>
</div>
<div className="collapse collapse-plus bg-base-100 border border-base-300">
  <input type="radio" name="my-accordion-3" />
  <div className="collapse-title font-semibold">What are the service provided by company?</div>
  <div className="collapse-content text-sm">We provide Engineering solution to the civil and industry field.</div>
</div>
<div className="collapse collapse-plus bg-base-100 border border-base-300">
  <input type="radio" name="my-accordion-3" />
  <div className="collapse-title font-semibold">How long does it take to build a house?</div>
  <div className="collapse-content text-sm">Go to "My Account" settings and select "Edit Profile" to make changes.</div>
</div>
            </div>
            {/* right-text */}
             <div className="w-full lg:w-1/2 lg:pl-16">
          <p className="text-sm uppercase font-semibold text-yellow-400 mb-2">
            Dealing with your worries
          </p>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            If Your Question Is Not Here <span className="text-green-500">Contact Us </span> 
          </h2>
          <NavLink to="/contact-us" className="bg-orange-400 p-3 mt-5">Contact Us</NavLink>
        </div>
        </div>
    );
};

export default FAQ;