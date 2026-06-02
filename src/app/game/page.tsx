'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Pause, Trophy, MousePointer2 } from 'lucide-react';

export default function GamePage() {
  const router = useRouter();
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(256);
  const [isPressed, setIsPressed] = useState(false);
  const [playerY, setPlayerY] = useState(0);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    let time = 0;
    const animate = () => {
      time += 0.05;
      // 简单的跳跃动画
      setPlayerY(Math.sin(time) * 50 - 50);
      animationRef.current = requestAnimationFrame(animate);
    };
    
    if (isPressed) {
      animationRef.current = requestAnimationFrame(animate);
      const timer = setInterval(() => {
        setScore(s => s + 1);
      }, 100);
      return () => {
        clearInterval(timer);
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
      };
    }
  }, [isPressed]);

  const handleStartPress = () => {
    setIsPressed(true);
  };

  const handleEndPress = () => {
    setIsPressed(false);
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col"
      onMouseDown={handleStartPress}
      onMouseUp={handleEndPress}
      onMouseLeave={handleEndPress}
      onTouchStart={handleStartPress}
      onTouchEnd={handleEndPress}
    >
      {/* 顶部状态栏 */}
      <div className="w-full max-w-md mx-auto px-4 py-6 flex items-center justify-between">
        <div className="text-gray-800 font-semibold">9:41</div>
        <h1 className="text-2xl font-bold text-gray-900">分数: {score}</h1>
        <button
          onClick={() => router.push('/pause')}
          className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
        >
          <div className="w-8 h-8 flex items-center justify-center text-gray-800 font-bold">
            00
          </div>
        </button>
      </div>

      {/* 最高分 */}
      <div className="w-full max-w-md mx-auto px-4 mb-8">
        <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100">
          <Trophy className="w-4 h-4 text-gray-600" />
          <span className="text-gray-700 font-medium">最佳: {highScore}</span>
        </div>
      </div>

      {/* 游戏区域 */}
      <div className="flex-1 w-full max-w-md mx-auto px-4 relative">
        {/* 提示气泡 */}
        {!isPressed && (
          <div className="absolute top-20 left-1/2 transform -translate-x-1/2 z-10">
            <div className="bg-white rounded-2xl px-6 py-4 shadow-lg border border-gray-100">
              <div className="flex flex-col items-center gap-2">
                <MousePointer2 className="w-8 h-8 text-blue-400" />
                <p className="text-gray-700 font-medium">长按屏幕控制</p>
              </div>
            </div>
          </div>
        )}

        {/* 障碍物 */}
        <div className="absolute top-40 right-8 w-32 h-24 bg-orange-400 rounded-sm shadow-lg border-b-4 border-orange-600"></div>

        {/* 玩家 */}
        <div
          className="absolute bottom-32 left-8 w-40 h-32 bg-blue-500 rounded-sm shadow-lg border-b-4 border-blue-700 transition-transform"
          style={{
            transform: `translateY(${playerY}px)`,
          }}
        >
          {/* 玩家的脸 */}
          <div className="absolute top-4 left-4 w-16 h-20 bg-gray-900 rounded-t-lg flex flex-col items-center justify-start pt-2">
            <div className="flex gap-3 mb-2">
              <div className="w-4 h-4 bg-white rounded-full"></div>
              <div className="w-4 h-4 bg-white rounded-full"></div>
            </div>
            <div className="w-12 h-2 bg-gray-800 rounded-full"></div>
          </div>
          {/* 玩家的舌头 */}
          <div
            className="absolute top-12 right-2 w-6 h-12 bg-red-500 rounded-lg transform rotate-12 transition-transform"
            style={{
              transform: `rotate(${isPressed ? -30 : 12}deg)`,
            }}
          ></div>
        </div>
      </div>

      {/* 底部信息 */}
      <div className="w-full max-w-md mx-auto px-4 pb-8 text-center">
        <p className="text-gray-400 text-sm">GAMEPLAY ACTIVE • V 1.0.4</p>
      </div>
    </div>
  );
}
