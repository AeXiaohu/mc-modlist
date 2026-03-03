import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../store/store';

const Navbar: React.FC = () => {
  const { user, isAuthenticated } = useSelector((state: RootState) => state.user);

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white font-bold">MC</span>
              </div>
              <span className="text-xl font-bold text-gray-900 dark:text-white">ModList</span>
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <NavLink to="/" className={({ isActive }) => 
              `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'text-primary' : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'}`
            }>
              首页
            </NavLink>
            <NavLink to="/categories" className={({ isActive }) => 
              `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'text-primary' : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'}`
            }>
              分类
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => 
              `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'text-primary' : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'}`
            }>
              关于
            </NavLink>
          </div>
          <div className="flex items-center space-x-4">
            {isAuthenticated && user ? (
              <div className="flex items-center space-x-4">
                <NavLink to="/profile" className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full overflow-hidden">
                    <img src={user.avatar} alt={user.username} className="w-full h-full object-cover" />
                  </div>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">{user.username}</span>
                </NavLink>
              </div>
            ) : (
              <>
                <Link to="/login" className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                  登录
                </Link>
                <Link to="/register" className="px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors">
                  注册
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
