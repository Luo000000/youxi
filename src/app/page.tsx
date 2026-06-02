'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Zap, Settings, Trophy, Volume2, VolumeX } from 'lucide-react';
import { mockHighScore, mockGameSettings } from '@/lib/mockData';

export default function HomePage() {
  const router = useRouter();
  const [soundEnabled, setSoundEnabled] = useState(mockGameSettings.soundEnabled);

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 py-8">
      {/* 顶部状态栏 */}
      <div className="w-full max-w-md flex items-center justify-between mb-12">
        <div className="text-gray-800 font-semibold">9:41</div>
        <button
          onClick={() => {}}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <Settings className="w-6 h-6 text-gray-800" />
        </button>
      </div>

      {/* 游戏Logo和标题 */}
      <div className="text-center mb-12">
        <div className="relative inline-block mb-4">
          <div className="w-32 h-32 bg-blue-100 rounded-3xl flex items-center justify-center mx-auto border-4 border-blue-200">
            <div className="w-24 h-24 bg-blue-500 rounded-2xl flex items-center justify-center">
              <Zap className="w-12 h-12 text-white" fill="currentColor" />
            </div>
          </div>
        </div>
        <p className="text-gray-600 text-lg font-medium">极简像素跳跃游戏</p>
      </div>

      {/* 开始游戏按钮 */}
      <button
        onClick={() => router.push('/game')}
        className="w-full max-w-md bg-blue-500 hover:bg-blue-600 text-white text-xl font-bold py-5 px-8 rounded-2xl shadow-lg transform transition-all hover:scale-105 active:scale-95 mb-6 border-b-4 border-blue-700"
      >
        <div className="flex items-center justify-center gap-3">
          <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
            <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
          </svg>
          开始游戏
        </div>
      </button>

      {/* 最高分显示 */}
      <div className="flex items-center gap-2 text-gray-700 mb-8">
        <Trophy className="w-6 h-6 text-amber-500" />
        <span className="text-lg">最高得分: {mockHighScore}</span>
      </div>

      {/* 排行榜和音效按钮 */}
      <div className="grid grid-cols-2 gap-4 w-full max-w-md mb-8">
        <button
          onClick={() => router.push('/leaderboard')}
          className="flex items-center justify-center gap-2 py-4 bg-white border-2 border-blue-200 text-blue-600 font-semibold rounded-2xl hover:bg-blue-50 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
          排行榜
        </button>

        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className="flex items-center justify-center gap-2 py-4 bg-white border-2 border-blue-200 text-blue-600 font-semibold rounded-2xl hover:bg-blue-50 transition-colors"
        >
          {soundEnabled ? (
            <Volume2 className="w-6 h-6" />
          ) : (
            <VolumeX className="w-6 h-6" />
          )}
          {soundEnabled ? '音效开' : '音效关'}
        </button>
      </div>

      {/* 版本信息 */}
      <div className="text-center mb-8">
        <p className="text-gray-400 text-sm">VERSION 1.0.4 - PIXEL STACK</p>
        <div className="flex items-center justify-center gap-2 mt-2">
          <div className="w-3 h-3 bg-blue-200 rounded-full"></div>
          <div className="w-3 h-3 bg-orange-200 rounded-full"></div>
        </div>
      </div>

      {/* 全球排名卡片 */}
      <div className="w-full max-w-md bg-gradient-to-r from-orange-50 to-amber-50 rounded-2xl p-6 border border-orange-100 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <Trophy className="w-6 h-6 text-orange-500" />
            </div>
            <div>
              <p className="text-gray-800 font-semibold">全球排名</p>
              <p className="text-gray-600">查看你在 12.5k 玩家中的位置</p>
            </div>
          </div>
          <button
            onClick={() => router.push('/leaderboard')}
            className="text-gray-400 hover:text-gray-600"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* 底部信息 */}
      <div className="mt-8 text-gray-400 text-sm">
        Made with 🎮 Visily
      </div>
    </div>
  );
}
