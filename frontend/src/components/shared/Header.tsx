// src/components/shared/Header.tsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext'; // Import useAuth hook
import { Role } from '../../types/user.types'; // Import Role enum
import { UserCircleIcon, BookmarkIcon } from '@heroicons/react/24/outline'

const Header: React.FC = () => {
  const { user, logout, isAuthenticated, hasRole } = useAuth(); // Use the auth context
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login'); // Redirect to login after logout
  };

  return (
    <header className="bg-white dark:bg-gray-800 shadow-md">
      <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo/Brand Name */}
        <Link to="/" className="text-xl font-semibold text-indigo-600 dark:text-indigo-400">
          Coffee Shop
        </Link>

        {/* Navigation Links */}
        <div className="space-x-4 flex items-center">
          <Link to="/" className="text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400">
            Home
          </Link>
          <Link to="/cafe-tables" className="text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400">
            View Tables
          </Link>

          {/* --- Authenticated User Links --- */}
          {isAuthenticated() && (
            <>
               <Link to="/my-bookings" className="text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400 inline-flex items-center" title="My Bookings">
                   <BookmarkIcon className="h-5 w-5 mr-1" />
                   My Bookings
               </Link>
               <Link to="/profile" className="text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400 inline-flex items-center" title="My Profile">
                    <UserCircleIcon className="h-5 w-5 mr-1" />
                   Profile
               </Link>
              <p>|</p>   
            </>
          )}

           {/* Admin Links - Conditionally Rendered */}
           {hasRole(Role.ADMIN) && (
                <>
                     <Link to="/admin/dashboard" className="text-orange-400 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400">
                        Admin Dashboard
                    </Link>
                    {/* Add more admin links if needed, e.g., directly to user/table management */}
                     {/* <Link to="/admin/cafe-tables" className="text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400">
                       Manage Tables
                    </Link>
                     <Link to="/admin/users" className="text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400">
                        Manage Users
                    </Link> */}
                </>
           )}


          {/* Auth Links - Conditionally Rendered */}
          {isAuthenticated() ? (
            <>
              <span className="text-gray-700 dark:text-gray-300 text-xl"><b>{user?.username}</b></span>
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition duration-150"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="bg-indigo-500 hover:bg-indigo-600 text-white px-3 py-1 rounded text-sm transition duration-150"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm transition duration-150"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;