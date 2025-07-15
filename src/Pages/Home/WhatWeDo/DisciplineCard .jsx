import React from 'react';

const DisciplineCard = ({ number, title, description }) => {
  return (
    <div className="border shadow-xl border-gray-200 rounded-lg p-6 hover:shadow-2xl transition-shadow h-full flex flex-col">
      <div className="text-4xl font-bold text-gray-200 mb-4">{number.toString().padStart(2, '0')}</div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 mb-4 flex-grow">{description}</p>
      
    </div>
  );
};

export default DisciplineCard;
