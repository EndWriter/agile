import React, { useState } from 'react';

interface TooltipProps {
  text: React.ReactNode;
  children: React.ReactNode;
}

const Tooltip: React.FC<TooltipProps> = ({ text, children }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative flex text-center"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
      {isHovered && (
        <div className="absolute text-left z-[999] text-black border-2 border-gray-300 px-2 font-semibold bg-white rounded-md right-0 top-6 transform mb-2 shadow-md">
          <p className='w-32'>{text}</p>
        </div>
      )}
    </div>
  );
};

export default Tooltip;
