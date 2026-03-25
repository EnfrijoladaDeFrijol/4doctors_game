import { useNavigate } from 'react-router';
import { ArrowLeft, Trophy, TrendingUp, Target, Award, Medal } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';

export function StatsPage() {
  const navigate = useNavigate();

  const fullLeaderboard = [
    { rank: 1, name: 'John Kun', points: 12450, avatar: '👨‍⚕️', change: 0 },
    { rank: 2, name: 'John Smith', points: 11682, avatar: '👨‍⚕️', change: 1, isCurrentUser: true },
    { rank: 3, name: 'John Doe', points: 10123, avatar: '👨‍⚕️', change: -1 },
    { rank: 4, name: 'María García', points: 9845, avatar: '👩‍⚕️', change: 2 },
    { rank: 5, name: 'Carlos Ruiz', points: 9234, avatar: '👨‍⚕️', change: 0 },
    { rank: 6, name: 'Ana Martínez', points: 8967, avatar: '👩‍⚕️', change: -2 },
    { rank: 7, name: 'Luis Pérez', points: 8543, avatar: '👨‍⚕️', change: 3 },
    { rank: 8, name: 'Sofia López', points: 8234, avatar: '👩‍⚕️', change: 0 },
  ];

  const achievements = [
    { id: 1, name: 'Racha de 7 días', icon: '🔥', unlocked: true },
    { id: 2, name: '50 casos resueltos', icon: '📚', unlocked: true },
    { id: 3, name: 'Experto en cardiología', icon: '❤️', unlocked: true },
    { id: 4, name: '100 casos resueltos', icon: '🏆', unlocked: false },
    { id: 5, name: 'Racha de 30 días', icon: '⚡', unlocked: false },
    { id: 6, name: 'Top 10 global', icon: '🌟', unlocked: false },
  ];

  const categoryProgress = [
    { name: 'Cardiología', progress: 75, cases: 18, total: 24 },
    { name: 'Neurología', progress: 45, cases: 8, total: 18 },
    { name: 'Medicina General', progress: 60, cases: 25, total: 42 },
    { name: 'Neumología', progress: 30, cases: 6, total: 20 },
  ];

  const getMedalColor = (rank: number) => {
    switch (rank) {
      case 1: return 'text-yellow-500';
      case 2: return 'text-gray-400';
      case 3: return 'text-orange-600';
      default: return 'text-gray-300';
    }
  };

  return (
    <div className="px-4 sm:px-6 py-6 sm:py-8 space-y-6 pb-24 md:pb-8">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate('/')}
          className="rounded-full"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="font-bold text-2xl sm:text-3xl text-gray-900">Estadísticas</h1>
          <p className="text-sm sm:text-base text-gray-600">Tu progreso y clasificación</p>
        </div>
      </div>

      {/* Current Ranking Card */}
      <Card className="p-5 sm:p-6 bg-gradient-to-br from-teal-500 to-teal-600 border-0 shadow-lg">
        <div className="text-center">
          <Trophy className="w-12 h-12 sm:w-14 sm:h-14 text-yellow-300 mx-auto mb-2" />
          <p className="text-teal-100 text-sm sm:text-base mb-1">Tu posición actual</p>
          <div className="flex items-center justify-center gap-2">
            <span className="text-4xl sm:text-5xl font-bold text-white">#2</span>
            <Badge className="bg-green-400 text-green-900 border-0">
              <TrendingUp className="w-3 h-3 mr-1" />
              +1
            </Badge>
          </div>
          <p className="text-teal-100 text-sm sm:text-base mt-2">11,682 puntos</p>
        </div>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="p-3 sm:p-4 text-center">
          <Target className="w-6 h-6 sm:w-7 sm:h-7 text-green-600 mx-auto mb-1" />
          <p className="text-xl sm:text-2xl font-bold text-gray-900">147</p>
          <p className="text-xs sm:text-sm text-gray-500">Casos</p>
        </Card>
        <Card className="p-3 sm:p-4 text-center">
          <Award className="w-6 h-6 sm:w-7 sm:h-7 text-purple-600 mx-auto mb-1" />
          <p className="text-xl sm:text-2xl font-bold text-gray-900">3</p>
          <p className="text-xs sm:text-sm text-gray-500">Logros</p>
        </Card>
        <Card className="p-3 sm:p-4 text-center">
          <Medal className="w-6 h-6 sm:w-7 sm:h-7 text-orange-600 mx-auto mb-1" />
          <p className="text-xl sm:text-2xl font-bold text-gray-900">12</p>
          <p className="text-xs sm:text-sm text-gray-500">Días racha</p>
        </Card>
      </div>

      {/* Category Progress */}
      <div>
        <h2 className="font-semibold text-gray-900 mb-3 text-base sm:text-lg">Progreso por categoría</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {categoryProgress.map((category) => (
            <Card key={category.name} className="p-4 sm:p-5">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-medium text-gray-900 text-sm sm:text-base">{category.name}</h3>
                <span className="text-xs sm:text-sm text-gray-500">
                  {category.cases}/{category.total}
                </span>
              </div>
              <Progress value={category.progress} className="h-2" />
              <p className="text-xs sm:text-sm text-gray-500 mt-1">{category.progress}% completado</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div>
        <h2 className="font-semibold text-gray-900 mb-3 text-base sm:text-lg">Logros</h2>
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          {achievements.map((achievement) => (
            <Card
              key={achievement.id}
              className={`p-3 sm:p-4 text-center ${
                achievement.unlocked
                  ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200'
                  : 'bg-gray-50 border-gray-200 opacity-50'
              }`}
            >
              <div className="text-3xl sm:text-4xl mb-1">{achievement.icon}</div>
              <p className="text-xs text-gray-700 leading-tight">{achievement.name}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Full Leaderboard */}
      <div>
        <h2 className="font-semibold text-gray-900 mb-3 flex items-center gap-2 text-base sm:text-lg">
          <Trophy className="w-5 h-5 text-teal-600" />
          Clasificación Global
        </h2>
        <Card className="divide-y divide-gray-100">
          {fullLeaderboard.map((entry) => (
            <div
              key={entry.rank}
              className={`flex items-center justify-between p-3 sm:p-4 ${
                entry.isCurrentUser ? 'bg-teal-50' : 'bg-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 sm:w-10 text-center">
                  {entry.rank <= 3 ? (
                    <Medal className={`w-6 h-6 sm:w-7 sm:h-7 ${getMedalColor(entry.rank)} mx-auto`} />
                  ) : (
                    <span className="text-sm sm:text-base font-semibold text-gray-500">#{entry.rank}</span>
                  )}
                </div>
                <div className="text-2xl sm:text-3xl">{entry.avatar}</div>
                <div className="min-w-0">
                  <p className={`text-sm sm:text-base font-medium truncate ${
                    entry.isCurrentUser ? 'text-teal-900' : 'text-gray-900'
                  }`}>
                    {entry.name}
                    {entry.isCurrentUser && (
                      <Badge className="ml-2 text-xs bg-teal-600">Tú</Badge>
                    )}
                  </p>
                  <div className="flex items-center gap-1">
                    <p className="text-xs sm:text-sm text-gray-500">{entry.points.toLocaleString()} pts</p>
                    {entry.change !== 0 && (
                      <span className={`text-xs ${
                        entry.change > 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {entry.change > 0 ? '↑' : '↓'}{Math.abs(entry.change)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}