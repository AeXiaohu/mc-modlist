import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store/store';
import { logout } from '../store/userSlice';
import Navbar from '../components/Navbar';
import { mockMods } from '../services/mockData';

const ProfilePage: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch();

  // 模拟收藏的模组
  const favoriteMods = mockMods.slice(0, 3);
  // 模拟下载记录
  const downloadHistory = mockMods.slice(1, 4);
  // 模拟浏览历史
  const browseHistory = mockMods.slice(2, 5);

  const handleLogout = () => {
    dispatch(logout());
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-800">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="flex justify-center items-center min-h-[80vh]">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">请先登录</h2>
              <a href="/login" className="text-primary hover:underline">去登录</a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-800">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* 侧边栏 */}
          <div className="md:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <div className="flex flex-col items-center">
                <div className="w-24 h-24 rounded-full overflow-hidden mb-4">
                  <img src={user.avatar} alt={user.username} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{user.username}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{user.email}</p>
                <button
                  onClick={handleLogout}
                  className="w-full py-2 px-4 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  退出登录
                </button>
              </div>
              <div className="mt-6 space-y-2">
                <a href="#" className="block px-4 py-2 bg-primary bg-opacity-10 text-primary rounded-lg">
                  个人信息
                </a>
                <a href="#" className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                  收藏的模组
                </a>
                <a href="#" className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                  下载记录
                </a>
                <a href="#" className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                  浏览历史
                </a>
                <a href="#" className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                  通知设置
                </a>
              </div>
            </div>
          </div>

          {/* 主内容 */}
          <div className="md:col-span-3 space-y-6">
            {/* 个人信息 */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">个人信息</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">用户名</label>
                  <p className="text-gray-900 dark:text-white">{user.username}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">邮箱</label>
                  <p className="text-gray-900 dark:text-white">{user.email}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">注册日期</label>
                  <p className="text-gray-900 dark:text-white">{new Date(user.createdAt).toLocaleDateString()}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">角色</label>
                  <p className="text-gray-900 dark:text-white">{user.role === 'admin' ? '管理员' : '用户'}</p>
                </div>
              </div>
              <button className="mt-4 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                编辑个人信息
              </button>
            </div>

            {/* 收藏的模组 */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">收藏的模组</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {favoriteMods.map((mod) => (
                  <div key={mod.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                    <div className="flex items-center mb-2">
                      <img src={mod.thumbnail} alt={mod.name} className="w-12 h-12 rounded object-cover mr-3" />
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">{mod.name}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{mod.author}</p>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-500 dark:text-gray-400">{mod.minecraftVersion}</span>
                      <button className="text-red-500 hover:text-red-700">取消收藏</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 下载记录 */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">下载记录</h2>
              <div className="space-y-4">
                {downloadHistory.map((mod) => (
                  <div key={mod.id} className="flex items-center justify-between border-b border-gray-200 dark:border-gray-700 pb-4">
                    <div className="flex items-center">
                      <img src={mod.thumbnail} alt={mod.name} className="w-12 h-12 rounded object-cover mr-3" />
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">{mod.name}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{mod.version}</p>
                      </div>
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">2023-12-01</div>
                  </div>
                ))}
              </div>
            </div>

            {/* 浏览历史 */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">浏览历史</h2>
              <div className="space-y-4">
                {browseHistory.map((mod) => (
                  <div key={mod.id} className="flex items-center justify-between border-b border-gray-200 dark:border-gray-700 pb-4">
                    <div className="flex items-center">
                      <img src={mod.thumbnail} alt={mod.name} className="w-12 h-12 rounded object-cover mr-3" />
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">{mod.name}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{mod.shortDescription}</p>
                      </div>
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">2023-12-02</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
