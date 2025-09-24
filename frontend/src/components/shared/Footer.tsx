// src/components/shared/Footer.tsx
import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-200 dark:bg-gray-800 text-center py-4 mt-auto"> {/* mt-auto pushes footer down */}
      <div className="container mx-auto px-4 text-gray-600 dark:text-gray-400 text-sm">
        © {currentYear} Coffee Shop Booking. All rights reserved.
        {/* Add other footer links or info if needed */}
      </div>
    </footer>
  );
};

export default Footer;