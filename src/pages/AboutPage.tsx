import React from 'react';
import Navbar from '../components/Navbar';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-800">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">关于我们</h1>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Minecraft 模组列表</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            这是一个专门为 Minecraft 玩家设计的模组列表网站，旨在帮助玩家发现和下载优质的模组资源。
          </p>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            我们提供了丰富的模组分类，包括科技、魔法、冒险、优化、装饰等多种类型，玩家可以根据自己的需求和兴趣进行筛选和搜索。
          </p>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            网站还支持用户注册、登录和个人中心管理，玩家可以收藏喜欢的模组，查看下载历史和浏览历史，获得更好的个性化体验。
          </p>
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">联系我们</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-2">
              如果你有任何问题或建议，欢迎联系我们：
            </p>
            <p className="text-gray-600 dark:text-gray-400">
              邮箱：contact@modlist.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;