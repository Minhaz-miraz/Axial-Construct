import React from 'react';

const ProjectCard = ({ image, title, location, link }) => (
  <div className="bg-[#003153] rounded-lg shadow-lg overflow-hidden flex flex-col">
    <img src={image} alt={title} className="w-full h-full object-cover" />
    <div className="p-4 flex flex-col flex-grow">
      <h3 className="text-lg font-bold text-white inline-block px-2 py-1 rounded">{title}</h3>
      <p className="text-gray-300 text-sm mt-2 flex-grow">
        <svg className="inline-block w-4 h-4 mr-1 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 2a6 6 0 016 6c0 4-6 10-6 10S4 12 4 8a6 6 0 016-6z" clipRule="evenodd"/>
        </svg>
        {location}
      </p>
    
    </div>
  </div>
);

const ProjectCardSection = () => {
  const projects = [
    {
      image: "https://html.merku.love/axial/img/projects/01.webp",
      title: "Jazzy Elite Construction Shopping",
      location: "100 Sunrise Ct Hamel, Minnesota",
     
    },
    {
      image: "https://html.merku.love/axial/img/projects/02.webp",
      title: "Fresh Concept Construction Renovation",
      location: "Rocky Highway Port Juana",
    },
    
    {
      image: "https://html.merku.love/axial/img/projects/03.webp",
      title: "Installation and Creation of a Supply System",
      location: "Ernest Mount Bartonstad"
    },
    
    {
      image: "https://html.merku.love/axial/img/projects/05.webp",
      title: "Food Factory Design and Construction",
      location: "Karli Turnpike Apt. 993 Port Valentine",
    },
  ];

  return (
    <section className="bg-[#003153] py-16">
      <div className="max-w-6xl mx-auto px-4">
        <p className="text-sm font-semibold uppercase text-yellow-400 mb-2">What We Do</p>
        <h2 className="text-4xl font-bold text-white mb-8">
          Our <span className="text-green-500">Projects</span>
        </h2>
        <div className="grid gap-8 sm:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard
              key={i}
              image={p.image}
              title={p.title}
              location={p.location}
              
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectCardSection;
