import React, { useState } from 'react';

const reviews = [
  {
    text: '“We felt truly prioritized, even on smaller projects. Their attention to detail, professionalism, and client-first attitude make them stand out. Highly recommended!”',
    name: 'Sarah Doe',
    company: 'BSRM',
    avatar: 'https://i.pravatar.cc/100?img=32'
  },
  {
    text: '“Your team exceeded every expectation—working late nights to meet tight deadlines without sacrificing quality. We’re beyond impressed.”.',
    name: 'John Smith',
    company: 'BizCorp',
    avatar: 'https://i.pravatar.cc/100?img=12'
  },
  {
    text: '“Excellent service! They communicated clearly, stayed responsive, and even followed up by phone when urgent issues arose. Seamless collaboration all around.”',
    name: 'Alice Johnson',
    company: 'TechSolutions',
    avatar: 'https://i.pravatar.cc/100?img=44'
  },
  // ...add more testimonials
];

const ReviewSection = () => {
  const [current, setCurrent] = useState(0);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 flex flex-col-reverse lg:flex-row items-center lg:py-20">
        {/* Left side: Carousel */}
        <div className="w-full lg:w-1/2 mb-8 lg:mb-0">
          <div className="border-l-4 border-gray-300 pl-6">
            <p className="text-gray-700 leading-relaxed mb-6">
              {reviews[current].text}
            </p>
            <div className="flex items-center">
              <img
                src={reviews[current].avatar}
                alt={reviews[current].name}
                className="w-12 h-12 rounded-full object-cover mr-4"
              />
              <div>
                <p className="font-semibold text-gray-900">
                  {reviews[current].name}
                </p>
                <p className="text-sm text-gray-500">
                  {reviews[current].company}
                </p>
              </div>
            </div>
          </div>
          {/* Navigation dots */}
          <div className="flex space-x-2 mt-6">
            {reviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`
                  w-3 h-3 rounded-full
                  ${idx === current ? 'bg-gray-900' : 'bg-gray-300'}
                `}
              />
            ))}
          </div>
        </div>

        {/* Right side: Title + CTA */}
        <div className="w-full lg:w-1/2 lg:pl-16">
          <p className="text-sm uppercase font-semibold text-yellow-400 mb-2">
            Feedback
          </p>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            What <span className="text-green-500">Our Clients</span> Say About Us
          </h2>
          
        </div>
      </div>
    </section>
  );
};

export default ReviewSection;
