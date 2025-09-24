// src/pages/HomePage.tsx
import React from 'react';
import MainLayout from '../layouts/MainLayout'; // Import layout
import CafeTableList from '../features/cafeTables/components/CafeTableList';

const HomePage: React.FC = () => {
  return (
    <MainLayout>
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4 text-indigo-700 dark:text-indigo-400">Welcome to the Coffee Shop!</h1>
        <p className="text-lg mb-6 text-gray-700 dark:text-gray-300">
          Find and book your favorite table for Coffee.
        </p>
        {/* You can add promotional content, images, or calls to action here */}
        <img
           src="https://png.pngtree.com/thumb_back/fh260/back_pic/05/07/17/01597324fa24651.jpg"
           alt="Coffee Shop interior"
           className="rounded-lg shadow-md mb-6 it mx-auto w-full"
        />
         {/* <a
          href="/cafe-tables" // Use Link from react-router-dom for internal navigation if preferred
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-6 rounded transition duration-300"
        >
          View Available Tables
        </a> */}
      </div>
      <p className='py-6 text-3xl font-bold'>Book table for you</p>
        <CafeTableList />
    </MainLayout>
  );
};

export default HomePage;