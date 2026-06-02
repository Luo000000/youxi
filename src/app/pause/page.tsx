'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Volume2, Music, Play, RotateCcw, Home } from 'lucide-react';
import { mockGameSettings } from '@/lib/mockData';

export default function PausePage() {
  const router = useRouter();
  const [soundEnabled, setSoundEnabled] = useState(mockGameSettings.soundEnabled);
  const [musicEnabled, setMusicEnabled] = useState(mockGameSettings.musicEnabled);

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 py-8">
      {/* 顶部状态栏 */}
      <div className="w-full max-w-md flex items-center justify-between mb-8">
        <div className="text-gray-800 font-semibold">9:41</div>
        <div></div>
      </div>

      {/* 暂停菜单容器 */}
      <div className="w-full max-w-md bg-white rounded-[3rem] border-4 border-blue-400 shadow-2xl p-8">
        {/* 暂停图标 */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-50 rounded-2xl mb-4">
            <div className="flex gap-1">
              <div className="w-3 h-8 bg-blue-200 rounded-full"></div>
              <div className="w-3 h-8 bg-blue-200 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* 标题 */}
        <h1 className="text-4xl font-bold text-gray-900 text-center mb-8">
          已暂停
        </h1>

        {/* 音效开关 */}
        <div className="space-y-4 mb-8">
          <div className="flex items-center justify-between bg-gray-50 rounded-2xl p-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                <Volume2 className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-xl font-semibold text-gray-800">音效</span>
            </div>
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`w-16 h-8 rounded-full transition-colors ${
              soundEnabled ? 'bg-blue-500' : 'bg-gray-300'
            }`}
            >
              <div
                className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform ${
                  soundEnabled ? 'translate-x-9' : 'translate-x-1'
                }`}
              ></div>
            </button>
          </div>

          <div className="flex items-center justify-between bg-gray-50 rounded-2xl p-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                <Music className="w-6 h-6 text-gray-600" />
              </div>
              <span className="text-xl font-semibold text-gray-800">音乐</span>
            </div>
            <button
              onClick={() => setMusicEnabled(!musicEnabled)}
              className={`w-16 h-8 rounded-full transition-colors ${
                musicEnabled ? 'bg-blue-500' : 'bg-gray-300'
              }`}
            >
              <div
                className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform ${
                  musicEnabled ? 'translate-x-9' : 'translate-x-1'
                }`}
              ></div>
            </button>
          </div>
        </div>

        {/* 按钮 */}
        <div className="space-y-3">
          <button
            onClick={() => router.push('/game')}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white text-xl font-bold py-4 px-6 rounded-2xl shadow-lg transform transition-all hover:scale-105 active:scale-95"
          >
            <div className="flex items-center justify-center gap-3">
              <Play className="w-6 h-6" fill="currentColor" />
              继续游戏
            </div>
          </button>

          <button
            onClick={() => router.push('/game')}
            className="w-full bg-orange-400 hover:bg-orange-500 text-white text-xl font-bold py-4 px-6 rounded-2xl shadow-lg transform transition-all hover:scale-105 active:scale-95"
          >
            <div className="flex items-center justify-center gap-3">
              <RotateCcw className="w-6 h-6" />
              重新开始
            </div>
          </button>

          <button
            onClick={() => router.push('/')}
            className="w-full bg-white border-2 border-gray-300 hover:bg-gray-50 text-gray-700 text-xl font-bold py-4 px-6 rounded-2xl transition-colors"
          >
            <div className="flex items-center justify-center gap-3">
              <Home className="w-6 h-6" />
              返回主页
            </div>
          </button>
        </div>

        {/* 底部装饰点 */}
        <div className="flex items-center justify-center gap-2 mt-8">
          <div className="w-3 h-3 bg-blue-200 rounded-full"></div>
          <div className="w-3 h-3 bg-blue-200 rounded-full"></div>
          <div className="w-3 h-3 bg-blue-200 rounded-full"></div>
        </div>
      </div>

      {/* 底部信息 */}
      <div className="mt-8 text-gray-400 text-sm">
        Made with 🎮 Visily
      </div>
    </div>
  );
}
