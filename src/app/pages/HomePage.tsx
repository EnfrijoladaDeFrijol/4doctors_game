import { Activity, Clock, TrendingUp, BarChart3 } from 'lucide-react';
import { useNavigate } from 'react-router';
import { ProfileCard } from '../components/ProfileCard';
import { StreakCard } from '../components/StreakCard';
import { StatCard } from '../components/StatCard';
import { LeaderboardCard } from '../components/LeaderboardCard';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';

export function HomePage() {
  const navigate = useNavigate();

  const leaderboardData = [
    { rank: 1, name: 'John Kun', points: 12450, isCurrentUser: false },
    { rank: 2, name: 'John Smith', points: 11682, isCurrentUser: true },
    { rank: 3, name: 'John Doe', points: 10123, isCurrentUser: false },
  ];

  return (
    <main className="px-4 sm:px-6 py-6 sm:py-8 space-y-5 pb-24 md:pb-8">
      {/* Profile Card */}
      <ProfileCard
        name="John Smith"
        subtitle="Residente de Medicina Interna"
        level="Nivel 5"
      />

      {/* Stats Button */}
      <Button
        variant="outline"
        className="w-full justify-between border-teal-200 text-teal-700 hover:bg-teal-50 hover:text-teal-800"
        onClick={() => navigate('/stats')}
      >
        <span className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5" />
          Ver estadísticas completas
        </span>
        <span className="text-xl">→</span>
      </Button>

      {/* Streak Card */}
      <StreakCard days={12} />

      {/* Main CTA Section */}
      <Card className="p-6 sm:p-8 bg-gradient-to-br from-teal-500 to-teal-600 border-0 shadow-lg">
        <div className="text-center space-y-4">
          <div>
            <h2 className="text-white font-semibold text-xl sm:text-2xl mb-2">
              ¿Listo para el desafío?
            </h2>
            <p className="text-teal-50 text-sm sm:text-base">
              Resuelve casos clínicos y mejora tus habilidades
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-3">
            <Button 
              size="lg" 
              className="w-full bg-white text-teal-700 hover:bg-gray-50 font-semibold shadow-md"
              onClick={() => navigate('/play')}
            >
              🩺 Resolver caso clínico
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              className="w-full border-white/30 text-white hover:bg-white/10 hover:text-white"
              onClick={() => navigate('/roles')}
            >
              🎮 Unirse a evento en vivo
            </Button>
          </div>
        </div>
      </Card>

      {/* Personal Stats Section */}
      <div>
        <h3 className="font-semibold text-gray-900 mb-3 px-1 text-base sm:text-lg">
          Resumen de progreso
        </h3>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          <StatCard
            icon={Activity}
            label="Casos resueltos"
            value={147}
            iconColor="text-green-600"
            iconBgColor="bg-green-100"
          />
          <StatCard
            icon={Clock}
            label="Tiempo promedio"
            value="8min"
            iconColor="text-blue-600"
            iconBgColor="bg-blue-100"
          />
          <StatCard
            icon={TrendingUp}
            label="Mejor racha"
            value="18 días"
            iconColor="text-purple-600"
            iconBgColor="bg-purple-100"
            className="col-span-2 lg:col-span-1"
          />
        </div>
      </div>

      {/* Leaderboard Preview */}
      <div>
        <LeaderboardCard
          entries={leaderboardData}
          onViewMore={() => navigate('/stats')}
        />
      </div>

      {/* Persistent Info Panel */}
      <Card className="p-5 sm:p-6 bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-white text-lg sm:text-xl">💡</span>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-1 text-sm sm:text-base">
              Tip del día
            </h4>
            <p className="text-sm sm:text-base text-gray-600">
              Mantén tu racha activa jugando al menos un caso al día. ¡Los médicos más consistentes logran mejores resultados!
            </p>
          </div>
        </div>
      </Card>
    </main>
  );
}