import { useNavigate } from 'react-router';
import { Clock, Brain, Heart, Stethoscope, ArrowLeft, Play } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';

export function PlayPage() {
  const navigate = useNavigate();

  const categories = [
    { 
      id: 'cardiology', 
      name: 'Cardiología', 
      icon: Heart, 
      color: 'text-red-600', 
      bgColor: 'bg-red-100',
      cases: 24 
    },
    { 
      id: 'neurology', 
      name: 'Neurología', 
      icon: Brain, 
      color: 'text-purple-600', 
      bgColor: 'bg-purple-100',
      cases: 18 
    },
    { 
      id: 'general', 
      name: 'Medicina General', 
      icon: Stethoscope, 
      color: 'text-teal-600', 
      bgColor: 'bg-teal-100',
      cases: 42 
    },
  ];

  const recentCases = [
    { id: 1, title: 'Paciente con dolor torácico', difficulty: 'Medio', completed: true },
    { id: 2, title: 'Infarto agudo de miocardio', difficulty: 'Difícil', completed: false },
    { id: 3, title: 'Hipertensión arterial', difficulty: 'Fácil', completed: true },
  ];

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
          <h1 className="font-bold text-2xl sm:text-3xl text-gray-900">Casos Clínicos</h1>
          <p className="text-sm sm:text-base text-gray-600">Elige una categoría o caso</p>
        </div>
      </div>

      {/* Daily Challenge Banner */}
      <Card className="p-5 sm:p-6 bg-gradient-to-br from-yellow-400 to-orange-500 border-0 shadow-lg">
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-2xl sm:text-3xl">⚡</span>
              <h3 className="font-bold text-white text-lg sm:text-xl">Desafío Diario</h3>
            </div>
            <p className="text-sm sm:text-base text-white/90 truncate">
              Caso de diabetes tipo 2
            </p>
            <div className="flex items-center gap-2 mt-2">
              <Clock className="w-4 h-4 text-white" />
              <span className="text-xs sm:text-sm text-white">Expira en 3h 24min</span>
            </div>
          </div>
          <Button 
            size="icon"
            className="bg-white text-orange-600 hover:bg-gray-50 rounded-full w-12 h-12 sm:w-14 sm:h-14 flex-shrink-0"
            onClick={() => navigate('/play/daily')}
          >
            <Play className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" />
          </Button>
        </div>
      </Card>

      {/* Categories */}
      <div>
        <h2 className="font-semibold text-gray-900 mb-3 text-base sm:text-lg">Categorías</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Card
                key={category.id}
                className="p-4 sm:p-5 cursor-pointer hover:shadow-md transition-shadow border border-gray-100"
                onClick={() => navigate(`/play/category/${category.id}`)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className={`${category.bgColor} rounded-lg p-3 flex-shrink-0`}>
                      <Icon className={`w-6 h-6 ${category.color}`} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-gray-900 text-sm sm:text-base truncate">{category.name}</h3>
                      <p className="text-xs sm:text-sm text-gray-500">{category.cases} casos</p>
                    </div>
                  </div>
                  <span className="text-gray-400 ml-2">→</span>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Recent Cases */}
      <div>
        <h2 className="font-semibold text-gray-900 mb-3 text-base sm:text-lg">Continuar aprendiendo</h2>
        <div className="space-y-3">
          {recentCases.map((caseItem) => (
            <Card
              key={caseItem.id}
              className="p-4 sm:p-5 cursor-pointer hover:shadow-md transition-shadow border border-gray-100"
              onClick={() => navigate(`/play/case/${caseItem.id}`)}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-900 mb-1 text-sm sm:text-base">{caseItem.title}</h3>
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge 
                      variant="outline"
                      className={
                        caseItem.difficulty === 'Fácil' 
                          ? 'border-green-300 text-green-700 text-xs'
                          : caseItem.difficulty === 'Medio'
                          ? 'border-yellow-300 text-yellow-700 text-xs'
                          : 'border-red-300 text-red-700 text-xs'
                      }
                    >
                      {caseItem.difficulty}
                    </Badge>
                    {caseItem.completed && (
                      <span className="text-xs text-green-600 font-medium">✓ Completado</span>
                    )}
                  </div>
                </div>
                <Play className="w-5 h-5 text-teal-600 flex-shrink-0" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}