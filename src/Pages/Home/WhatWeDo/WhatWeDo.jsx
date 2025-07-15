import React from 'react';
import DisciplineCard from './DisciplineCard ';

const disciplines = [
  {
    number: 1,
    title: 'Process Engineering',
    description:
'Optimization of industrial processes—from flow planning and equipment selection to system control and efficiency analysis—to boost output and maximize cost-effectiveness.'  },
  {
    number: 2,
    title: 'Construction Services',
    description: ' We begin with site analysis, feasibility studies, and conceptual design to align with client goals and regulatory requirements'
  },
  {
    number: 3,
    title: 'Civil Engineering',
    description: 'Planning, design, and supervision of infrastructure projects including roads, bridges, drainage systems, and earthworks, ensuring structural integrity and compliance with safety standards.'
  },
  {
    number: 4,
    title: 'Soil Test',
    description: 'Comprehensive laboratory and field testing of soil properties—such as bearing capacity, moisture, compaction, and composition—to ensure a stable and safe foundation for construction.'
  },
  {
    number: 5,
    title: 'Electrical Engineering',
    description: 'Expert design, testing, and upkeep of electrical systems—from power distribution and lighting to control systems and backup power—to ensure safety, efficiency, and reliability.'
  },
  {
    number: 6,
    title: 'Specialty Services',
    description: 'Tailored engineering solutions for unique project needs—from instrumentation, automation, and control systems to niche consultancy and specialized site support.'
  }
];

const WhatWeDo = () => (
  <section className="py-12 bg-white">
    <div className="max-w-6xl mx-auto px-4">
      <p className="text-sm uppercase text-yellow-500 font-semibold mb-2">What We Do</p>
      <h2 className="text-4xl font-bold text-gray-900 mb-8">
        Multi‑Disciplined Engineering <span className="text-green-500">Solutions</span>
      </h2>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {disciplines.map(d => (
          <DisciplineCard
            key={d.number}
            number={d.number}
            title={d.title}
            description={d.description}
           
          />
        ))}
      </div>
    </div>
  </section>
);

export default WhatWeDo;
