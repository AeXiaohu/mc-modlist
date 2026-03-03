import React from 'react';
import Navbar from '../components/Navbar';
import ModList from '../components/ModList';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-800">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            我的世界模组列表
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            发现并下载最优质的Minecraft模组
          </p>
        </div>
        <ModList />
      </div>
    </div>
  );
};

export default HomePage;
