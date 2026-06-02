import { Player } from '@/types';

export const mockPlayers: Player[] = [
  {
    id: '1',
    name: '跳跃大师_1',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50',
    rank: 1,
    score: 2840,
    globalRank: 12,
  },
  {
    id: '2',
    name: 'PixelKnight',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50',
    rank: 2,
    score: 2650,
    globalRank: 24,
  },
  {
    id: '3',
    name: '小跳蛙',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50',
    rank: 3,
    score: 2420,
    globalRank: 36,
  },
  {
    id: '4',
    name: 'LeapHero',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50',
    rank: 4,
    score: 2100,
    globalRank: 48,
  },
  {
    id: '5',
    name: '我不是菜',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=50',
    rank: 5,
    score: 1980,
    globalRank: 60,
    isCurrentUser: true,
  },
  {
    id: '6',
    name: 'DashBoy',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=50',
    rank: 6,
    score: 1850,
    globalRank: 72,
  },
  {
    id: '7',
    name: '云端漫步',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=50',
    rank: 7,
    score: 1720,
    globalRank: 84,
  },
  {
    id: '8',
    name: '方块达人',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=50',
    rank: 8,
    score: 1540,
    globalRank: 96,
  },
  {
    id: '9',
    name: '极速冲冲',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50',
    rank: 9,
    score: 1320,
    globalRank: 108,
  },
  {
    id: '10',
    name: '休闲玩家',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=50',
    rank: 10,
    score: 980,
    globalRank: 120,
  },
];

export const mockHighScore = 284;

export const mockGameSettings = {
  soundEnabled: true,
  musicEnabled: false,
};
