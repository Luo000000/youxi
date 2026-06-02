'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Home, Trophy, Share2, RotateCcw } from 'lucide-react';
import { mockPlayers } from '@/lib/mockData';

export default function LeaderboardPage() {
  const router = useRouter();
  const currentScore = 1980;
  const highScore = 2450;
  const jumpCount = 42;

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* 顶部导航栏 */}
      <div className="w-full max-w-md mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => router.push('/')}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-gray-800" />
          </button>
          <h1 className="text-xl font-bold text-gray-900">结算与排行</h1>
          <button
            onClick={() => router.push('/')}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <Home className="w-6 h-6 text-gray-800" />
          </button>
        </div>

        {/* 得分卡片 */}
        <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-3xl p-6 border border-orange-100 mb-6 relative overflow-hidden">
          {/* 背景装饰 */}
          <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
            <Trophy className="w-full h-full text-orange-500" />
          </div>
          
          <div className="relative">
            <div className="text-center mb-4">
              <div className="inline-flex items-center gap-2 bg-orange-200 text-orange-700 px-4 py-1 rounded-full text-sm font-semibold mb-4">
                本次得分
              </div>
              <div className="text-6xl font-black text-gray-900 mb-2">{currentScore}</div>
            </div>
            
            <div className="flex justify-center gap-8 pt-4 border-t border-orange-200">
              <div className="text-center">
                <div className="text-sm text-gray-600 mb-1">历史最高</div>
                <div className="text-xl font-bold text-gray-900">{highScore}</div>
              </div>
              <div className="w-px bg-orange-200"></div>
              <div className="text-center">
                <div className="text-sm text-gray-600 mb-1">跳跃次数</div>
                <div className="text-xl font-bold text-gray-900">{jumpCount}</div>
              </div>
            </div>
          </div>
        </div>

        {/* 排行榜标题 */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            全球排行榜
          </h2>
          <div className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg text-sm font-semibold">
            TOP 10
          </div>
        </div>

        {/* 排行榜列表 */}
        <div className="space-y-3 mb-6">
          {mockPlayers.map((player, index) => (
            <div
              key={player.id}
              className={`rounded-2xl p-4 border-2 transition-all ${
                player.isCurrentUser
                  ? 'bg-blue-50 border-blue-300'
                  : 'bg-white border-gray-100 hover:border-gray-200'
              }`}
            >
              <div className="flex items-center gap-4">
                {/* 排名 */}
                <div className="w-10 h-10 flex items-center justify-center">
                  {index === 0 && (
                    <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center text-white font-bold">
                      1
                    </div>
                  )}
                  {index === 1 && (
                    <div className="w-10 h-10 bg-gray-300 rounded-xl flex items-center justify-center text-gray-700 font-bold">
                      2
                    </div>
                  )}
                  {index === 2 && (
                    <div className="w-10 h-10 bg-orange-400 rounded-xl flex items-center justify-center text-white font-bold">
                      3
                    </div>
                  )}
                  {index >= 3 && (
                    <div className="text-gray-600 font-bold text-xl">
                      {index + 1}
                    </div>
                  )}
                </div>

                {/* 头像和名字 */}
                <div className="flex items-center gap-3 flex-1">
                  <img
                    src={player.avatar}
                    alt={player.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-gray-900 flex items-center gap-2">
                      {player.name}
                      {player.isCurrentUser && (
                        <span className="bg-blue-100 text-blue-600 text-xs px-2 py-0.5 rounded-full">
                          YOU
                        </span>
                      )}
                    </div>
                    <div className="text-sm text-gray-500">
                      全球排名 #{player.globalRank}
                    </div>
                  </div>
                </div>

                {/* 分数 */}
                <div className="text-right">
                  <div className="text-xl font-bold text-gray-900">
                    {player.score}
                  </div>
                  <div className="text-xs text-gray-400">PTS</div>
                </div>
              </div>

              {/* 当前用户的在线状态 */}
              {player.isCurrentUser && (
                <div className="mt-2 ml-14 flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-xs text-gray-500">在线</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* 底部按钮 */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <button className="flex items-center justify-center gap-2 py-4 bg-white border-2 border-blue-400 text-blue-600 font-semibold rounded-2xl hover:bg-blue-50 transition-colors">
            <Share2 className="w-6 h-6" />
            分享
          </button>

          <button
            onClick={() => router.push('/game')}
            className="flex items-center justify-center gap-2 py-4 bg-orange-400 hover:bg-orange-500 text-white font-semibold rounded-2xl transition-colors shadow-lg"
          >
            <RotateCcw className="w-6 h-6" />
            再玩一次
          </button>
        </div>

        {/* 排名提升信息 */}
        <div className="text-center text-gray-500 text-sm">
          你的全球排名已超过 68% 的玩家
        </div>
      </div>

      {/* 底部信息 */}
      <div className="mt-auto text-center py-4 text-gray-400 text-sm">
        Made with 🎮 Visily
      </div>
    </div>
  );
}
