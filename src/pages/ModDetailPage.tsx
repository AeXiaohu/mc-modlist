import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import type { Mod } from '../types/mod';
import { mockMods } from '../services/mockData';
import Navbar from '../components/Navbar';
import LazyImage from '../components/LazyImage';

const ModDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [mod, setMod] = useState<Mod | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // 模拟API调用
    const fetchModDetail = async () => {
      setLoading(true);
      try {
        // 模拟网络延迟
        await new Promise(resolve => setTimeout(resolve, 500));
        const foundMod = mockMods.find(m => m.id === id);
        if (foundMod) {
          setMod(foundMod);
        } else {
          // 模组不存在，重定向到首页
          navigate('/');
        }
      } catch (error) {
        console.error('Failed to fetch mod details:', error);
        navigate('/');
      } finally {
        setLoading(false);
      }
    };

    fetchModDetail();
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-800">
        <Navbar />
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  if (!mod) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-800">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-4">
          <Link to="/" className="text-primary hover:underline flex items-center">
            <span className="mr-2">←</span> 返回模组列表
          </Link>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
            <div className="md:col-span-1">
              <div className="rounded-lg overflow-hidden mb-4">
                <LazyImage 
                  src={mod.thumbnail} 
                  alt={mod.name} 
                  className="w-full h-auto"
                />
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">作者</h3>
                  <p className="text-gray-900 dark:text-white">{mod.author}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">版本</h3>
                  <p className="text-gray-900 dark:text-white">{mod.version}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Minecraft版本</h3>
                  <p className="text-gray-900 dark:text-white">{mod.minecraftVersion}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">发布日期</h3>
                  <p className="text-gray-900 dark:text-white">{mod.releaseDate}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">最后更新</h3>
                  <p className="text-gray-900 dark:text-white">{mod.lastUpdate}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">下载量</h3>
                  <p className="text-gray-900 dark:text-white">{mod.downloadCount.toLocaleString()}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">评分</h3>
                  <div className="flex items-center">
                    <span className="text-yellow-500 mr-1">★</span>
                    <span className="text-gray-900 dark:text-white">{mod.rating}</span>
                  </div>
                </div>
                <div className="pt-4">
                  <a 
                    href={mod.downloadLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-full block text-center px-4 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    下载模组
                  </a>
                </div>
              </div>
            </div>
            <div className="md:col-span-2">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{mod.name}</h1>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-3 py-1 bg-primary bg-opacity-10 text-primary rounded-full text-sm">
                  {mod.category}
                </span>
                {mod.tags.map((tag, index) => (
                  <span key={index} className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full text-sm">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">描述</h2>
                <p className="text-gray-700 dark:text-gray-300">{mod.description}</p>
              </div>
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">截图</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {mod.screenshots.map((screenshot, index) => (
                    <div key={index} className="rounded-lg overflow-hidden">
                      <LazyImage 
                        src={screenshot} 
                        alt={`${mod.name} screenshot ${index + 1}`} 
                        className="w-full h-auto"
                      />
                    </div>
                  ))}
                </div>
              </div>
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">安装教程</h2>
                <pre className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                  {mod.installationGuide}
                </pre>
              </div>
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">更新日志</h2>
                <pre className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                  {mod.changelog}
                </pre>
              </div>
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">兼容性</h2>
                <p className="text-gray-700 dark:text-gray-300">{mod.compatibility}</p>
              </div>
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">开发者信息</h2>
                <a 
                  href={mod.authorContact} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  {mod.authorContact}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">用户评论</h2>
          <div className="space-y-4">
            <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
              <div className="flex justify-between items-start">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center mr-3">
                    <span className="text-gray-600 dark:text-gray-300 font-medium">U1</span>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 dark:text-white">用户1</h3>
                    <div className="flex items-center mt-1">
                      {[...Array(5)].map((_, index) => (
                        <span key={index} className="text-yellow-500">★</span>
                      ))}
                    </div>
                  </div>
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400">2023-12-01</span>
              </div>
              <p className="mt-2 text-gray-700 dark:text-gray-300">
                这个模组非常好用，大大提升了游戏体验！
              </p>
            </div>
            <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
              <div className="flex justify-between items-start">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center mr-3">
                    <span className="text-gray-600 dark:text-gray-300 font-medium">U2</span>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 dark:text-white">用户2</h3>
                    <div className="flex items-center mt-1">
                      {[...Array(4)].map((_, index) => (
                        <span key={index} className="text-yellow-500">★</span>
                      ))}
                      <span className="text-gray-400">★</span>
                    </div>
                  </div>
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400">2023-11-15</span>
              </div>
              <p className="mt-2 text-gray-700 dark:text-gray-300">
                模组功能丰富，但是安装有点复杂，希望能有更详细的教程。
              </p>
            </div>
          </div>
          <div className="mt-6">
            <h3 className="text-md font-semibold text-gray-900 dark:text-white mb-2">发表评论</h3>
            <div className="space-y-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">评分</label>
                <div className="flex space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button key={star} className="text-gray-400 hover:text-yellow-500">
                      ★
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">评论内容</label>
                <textarea 
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  rows={4}
                  placeholder="写下你的评论..."
                ></textarea>
              </div>
              <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                提交评论
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModDetailPage;
