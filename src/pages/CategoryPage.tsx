import React from 'react';
import Navbar from '../components/Navbar';

const CategoryPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-800">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">模组分类</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">科技</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">包含工业、自动化、能源等科技类模组</p>
            <div className="flex justify-end">
              <button className="text-primary hover:underline">查看模组</button>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">魔法</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">包含法术、咒语、魔法物品等魔法类模组</p>
            <div className="flex justify-end">
              <button className="text-primary hover:underline">查看模组</button>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">冒险</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">包含地牢、boss、任务等冒险类模组</p>
            <div className="flex justify-end">
              <button className="text-primary hover:underline">查看模组</button>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">优化</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">包含性能优化、图形增强等优化类模组</p>
            <div className="flex justify-end">
              <button className="text-primary hover:underline">查看模组</button>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">装饰</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">包含建筑方块、家具、装饰品等装饰类模组</p>
            <div className="flex justify-end">
              <button className="text-primary hover:underline">查看模组</button>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">其他</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">包含其他类型的模组</p>
            <div className="flex justify-end">
              <button className="text-primary hover:underline">查看模组</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;