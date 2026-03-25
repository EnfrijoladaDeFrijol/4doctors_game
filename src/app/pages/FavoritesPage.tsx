import { useNavigate } from 'react-router';
import { Heart, ArrowLeft, Play, Bookmark } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';

export function FavoritesPage() {
  const navigate = useNavigate();

  const favoriteCases = [
    { 
      id: 1, 
      title: 'Paciente con dolor torácico agudo', 
      category: 'Cardiología',
      difficulty: 'Difícil', 
      score: 95,
      attempts: 3
    },
    { 
      id: 2, 
      title: 'Accidente cerebrovascular isquémico', 
      category: 'Neurología',
      difficulty: 'Difícil', 
      score: 88,
      attempts: 2
    },
    { 
      id: 3, 
      title: 'Neumonía adquirida en la comunidad', 
      category: 'Neumología',
      difficulty: 'Medio', 
      score: 92,
      attempts: 1
    },
    { 
      id: 4, 
      title: 'Cetoacidosis diabética', 
      category: 'Endocrinología',
      difficulty: 'Difícil', 
      score: 78,
      attempts: 4
    },
  ];

  const savedTopics = [
    { id: 1, name: 'Urgencias cardiovasculares', count: 8 },
    { id: 2, name: 'Diagnóstico diferencial', count: 12 },
    { id: 3, name: 'Casos raros', count: 5 },
  ];

  return (
    <div className="max-w-md mx-auto px-4 py-6 space-y-6 pb-24">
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
          <h1 className="font-bold text-2xl text-gray-900">Favoritos</h1>
          <p className="text-sm text-gray-600">Tus casos y temas guardados</p>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="p-4 bg-gradient-to-br from-pink-50 to-red-50 border-pink-100">
          <div className="flex items-center gap-2 mb-1">
            <Heart className="w-5 h-5 text-pink-600" fill="currentColor" />
            <span className="text-sm text-gray-600">Casos</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{favoriteCases.length}</p>
        </Card>
        <Card className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-100">
          <div className="flex items-center gap-2 mb-1">
            <Bookmark className="w-5 h-5 text-blue-600" fill="currentColor" />
            <span className="text-sm text-gray-600">Temas</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{savedTopics.length}</p>
        </Card>
      </div>

      {/* Saved Topics */}
      <div>
        <h2 className="font-semibold text-gray-900 mb-3">Temas guardados</h2>
        <div className="space-y-2">
          {savedTopics.map((topic) => (
            <Card
              key={topic.id}
              className="p-3 cursor-pointer hover:shadow-md transition-shadow border border-gray-100"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Bookmark className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-medium text-gray-900">{topic.name}</span>
                </div>
                <Badge variant="outline" className="text-xs">
                  {topic.count} casos
                </Badge>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Favorite Cases */}
      <div>
        <h2 className="font-semibold text-gray-900 mb-3">Casos favoritos</h2>
        <div className="space-y-3">
          {favoriteCases.map((caseItem) => (
            <Card
              key={caseItem.id}
              className="p-4 cursor-pointer hover:shadow-md transition-shadow border border-gray-100"
              onClick={() => navigate(`/play/case/${caseItem.id}`)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 mb-1">{caseItem.title}</h3>
                  <p className="text-xs text-gray-500">{caseItem.category}</p>
                </div>
                <Heart className="w-5 h-5 text-pink-500 flex-shrink-0" fill="currentColor" />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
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
                  <span className="text-xs text-gray-500">
                    {caseItem.attempts} {caseItem.attempts === 1 ? 'intento' : 'intentos'}
                  </span>
                </div>
                
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-teal-600">{caseItem.score}%</span>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-8 w-8 text-teal-600 hover:text-teal-700 hover:bg-teal-50"
                  >
                    <Play className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Empty State Message (conditional) */}
      {favoriteCases.length === 0 && (
        <Card className="p-8 text-center border-dashed">
          <Heart className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <h3 className="font-semibold text-gray-900 mb-1">No hay favoritos aún</h3>
          <p className="text-sm text-gray-500 mb-4">
            Marca casos como favoritos mientras resuelves casos clínicos
          </p>
          <Button onClick={() => navigate('/play')}>
            Explorar casos
          </Button>
        </Card>
      )}
    </div>
  );
}
