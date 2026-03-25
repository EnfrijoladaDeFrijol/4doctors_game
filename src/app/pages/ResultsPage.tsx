import { useNavigate, useParams } from 'react-router';
import { Trophy, Award, Target, Clock, TrendingUp, Home, Share2 } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';

export function ResultsPage() {
  const navigate = useNavigate();
  const { role } = useParams<{ role: 'participant' | 'organizer' }>();
  
  const isOrganizer = role === 'organizer';

  const userStats = {
    finalScore: 720,
    correctAnswers: 6,
    totalQuestions: 8,
    accuracy: 75,
    averageTime: 12,
    rank: 2,
    totalParticipants: 4,
    newBadges: ['Racha x3', 'Velocidad'],
  };

  const finalRanking = [
    { rank: 1, name: 'Dra. María García', points: 780, accuracy: 87, avatar: '👩‍⚕️' },
    { rank: 2, name: 'Dr. Juan Pérez', points: 720, accuracy: 75, avatar: '👨‍⚕️', isMe: !isOrganizer },
    { rank: 3, name: 'Dr. Carlos López', points: 650, accuracy: 62, avatar: '👨‍⚕️' },
    { rank: 4, name: 'Dra. Ana Martínez', points: 580, accuracy: 50, avatar: '👩‍⚕️' },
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
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-blue-50">
      {/* Celebration Header */}
      <div className="bg-gradient-to-br from-teal-500 to-teal-600 text-white py-12 text-center">
        <div className="max-w-md mx-auto px-4">
          <div className="text-6xl mb-4">
            {userStats.rank === 1 ? '🏆' : userStats.rank === 2 ? '🥈' : userStats.rank === 3 ? '🥉' : '🎯'}
          </div>
          <h1 className="font-bold text-3xl mb-2">
            {userStats.rank === 1 
              ? '¡Felicitaciones!' 
              : userStats.rank <= 3 
              ? '¡Excelente trabajo!' 
              : '¡Buen intento!'}
          </h1>
          <p className="text-teal-100 mb-4">
            Quiz de Síndrome Coronario Agudo completado
          </p>
          <div className="flex items-center justify-center gap-6">
            <div>
              <p className="text-4xl font-bold">{userStats.finalScore}</p>
              <p className="text-sm text-teal-100">Puntos totales</p>
            </div>
            <div className="w-px h-12 bg-teal-400"></div>
            <div>
              <p className="text-4xl font-bold">#{userStats.rank}</p>
              <p className="text-sm text-teal-100">Tu posición</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 py-6 space-y-5 pb-24">
        {/* Performance Summary */}
        <Card className="p-5">
          <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-teal-600" />
            Resumen de Desempeño
          </h2>
          
          <div className="space-y-4">
            {/* Accuracy */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Precisión</span>
                <span className="text-sm font-semibold text-gray-900">
                  {userStats.correctAnswers}/{userStats.totalQuestions} correctas ({userStats.accuracy}%)
                </span>
              </div>
              <Progress value={userStats.accuracy} className="h-2" />
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-blue-50 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <Clock className="w-4 h-4 text-blue-600" />
                  <span className="text-xs text-gray-600">Tiempo promedio</span>
                </div>
                <p className="text-xl font-bold text-gray-900">{userStats.averageTime}s</p>
              </div>
              <div className="bg-green-50 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                  <span className="text-xs text-gray-600">Puntos totales</span>
                </div>
                <p className="text-xl font-bold text-gray-900">{userStats.finalScore}</p>
              </div>
            </div>
          </div>
        </Card>

        {/* New Badges */}
        {userStats.newBadges.length > 0 && (
          <Card className="p-5 bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200">
            <h2 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Award className="w-5 h-5 text-yellow-600" />
              ¡Nuevos Logros Desbloqueados!
            </h2>
            <div className="flex gap-3">
              {userStats.newBadges.map((badge, index) => (
                <div key={index} className="flex-1 bg-white rounded-lg p-3 text-center border border-yellow-200">
                  <div className="text-3xl mb-1">🏅</div>
                  <p className="text-xs font-medium text-gray-900">{badge}</p>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Final Ranking */}
        <Card className="p-5">
          <h2 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-teal-600" />
            Clasificación Final
          </h2>
          <div className="space-y-2">
            {finalRanking.map((entry) => (
              <div
                key={entry.rank}
                className={`flex items-center justify-between p-3 rounded-lg ${
                  entry.isMe 
                    ? 'bg-teal-50 border-2 border-teal-500' 
                    : 'bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 text-center">
                    {entry.rank <= 3 ? (
                      <Trophy className={`w-6 h-6 ${getMedalColor(entry.rank)} mx-auto`} />
                    ) : (
                      <span className="font-bold text-gray-500">#{entry.rank}</span>
                    )}
                  </div>
                  <div className="text-2xl">{entry.avatar}</div>
                  <div>
                    <p className={`text-sm font-medium ${entry.isMe ? 'text-teal-900' : 'text-gray-900'}`}>
                      {entry.name}
                      {entry.isMe && (
                        <Badge className="ml-2 text-xs bg-teal-600">Tú</Badge>
                      )}
                    </p>
                    <p className="text-xs text-gray-500">{entry.accuracy}% precisión</p>
                  </div>
                </div>
                <p className="font-bold text-gray-900">{entry.points}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Event Stats (Organizer) */}
        {isOrganizer && (
          <Card className="p-5 bg-blue-50 border-blue-200">
            <h2 className="font-semibold text-gray-900 mb-4">Estadísticas del Evento</h2>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600">Participantes</p>
                <p className="font-semibold text-gray-900 text-lg">{userStats.totalParticipants}</p>
              </div>
              <div>
                <p className="text-gray-600">Puntuación promedio</p>
                <p className="font-semibold text-gray-900 text-lg">682</p>
              </div>
              <div>
                <p className="text-gray-600">Precisión promedio</p>
                <p className="font-semibold text-gray-900 text-lg">68.5%</p>
              </div>
              <div>
                <p className="text-gray-600">Duración total</p>
                <p className="font-semibold text-gray-900 text-lg">4min 32s</p>
              </div>
            </div>
          </Card>
        )}

        {/* Actions */}
        <div className="space-y-3">
          <Button
            size="lg"
            variant="outline"
            className="w-full flex items-center justify-center gap-2"
          >
            <Share2 className="w-5 h-5" />
            Compartir resultados
          </Button>
          
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              onClick={() => navigate('/roles')}
            >
              Nuevo evento
            </Button>
            <Button
              className="bg-teal-600 hover:bg-teal-700"
              onClick={() => navigate('/')}
            >
              <Home className="w-4 h-4 mr-2" />
              Inicio
            </Button>
          </div>
        </div>

        {/* Tips */}
        <Card className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
          <div className="flex gap-3">
            <div className="text-2xl">💡</div>
            <div>
              <h3 className="font-semibold text-gray-900 text-sm mb-1">
                Mejora tu desempeño
              </h3>
              <p className="text-sm text-gray-700">
                Revisa los casos clínicos en modo práctica individual para mejorar tu precisión y velocidad.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
