import React from 'react';
import { Link } from 'react-router-dom';
import type { Mod } from '../types/mod';
import LazyImage from './LazyImage';

interface ModCardProps {
  mod: Mod;
}

const ModCard: React.FC<ModCardProps> = ({ mod }) => {
  return (
    <Link to={`/mod/${mod.id}`} className="block bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
      <div className="relative h-48 overflow-hidden">
        <LazyImage 
          src={mod.thumbnail} 
          alt={mod.name} 
          className="w-full h-full"
        />
        <div className="absolute top-2 right-2 bg-primary text-white text-xs font-bold px-2 py-1 rounded">
          {mod.minecraftVersion}
        </div>
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">{mod.name}</h3>
          <div className="flex items-center">
            <span className="text-yellow-500 mr-1">★</span>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{mod.rating}</span>
          </div>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
          {mod.shortDescription}
        </p>
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <span className="text-xs text-gray-500 dark:text-gray-400">作者: </span>
            <span className="text-xs font-medium text-gray-700 dark:text-gray-300 ml-1">{mod.author}</span>
          </div>
          <div className="flex items-center">
            <span className="text-xs text-gray-500 dark:text-gray-400">下载: </span>
            <span className="text-xs font-medium text-gray-700 dark:text-gray-300 ml-1">
              {mod.downloadCount.toLocaleString()}
            </span>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-1">
          <span className="px-2 py-1 bg-primary bg-opacity-10 text-primary text-xs rounded">
            {mod.category}
          </span>
          {mod.tags.slice(0, 2).map((tag, index) => (
            <span key={index} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
};

export default ModCard;
