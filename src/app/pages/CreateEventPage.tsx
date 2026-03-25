import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Play, Users, Clock, Plus, X } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';

export function CreateEventPage() {
  const navigate = useNavigate();
  const [eventName, setEventName] = useState('');
  const [selectedQuiz, setSelectedQuiz] = useState<string | null>(null);

  // Quiz templates disponibles
  const quizTemplates = [
    {
      id: 'coronario',
      name: 'Síndrome Coronario Agudo',
      category: 'Cardiología',
      questions: 8,
      difficulty: 'Avanzado',
      duration: '4 min',
      icon: '❤️',
    },
    {
      id: 'diabetes',
      name: 'Manejo de Diabetes Tipo 2',
      category: 'Endocrinología',
      questions: 10,
      difficulty: 'Medio',
      duration: '5 min',
      icon: '🩺',
    },
    {
      id: 'neumonia',
      name: 'Neumonía Adquirida en Comunidad',
      category: 'Neumología',
      questions: 6,
      difficulty: 'Fácil',
      duration: '3 min',
      icon: '🫁',
    },
    {
      id: 'trauma',
      name: 'Trauma Craneoencefálico',
      category: 'Urgencias',
      questions: 12,
      difficulty: 'Avanzado',
      duration: '6 min',
      icon: '🚑',
    },
  ];

  const handleCreateEvent = () => {
    if (!eventName || !selectedQuiz) return;
    // Guardar info del evento y navegar a mostrar QR
    navigate('/organizer/event-qr', {
      state: { eventName, quizId: selectedQuiz }
    });
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Fácil': return 'bg-green-100 text-green-800';
      case 'Medio': return 'bg-yellow-100 text-yellow-800';
      case 'Avanzado': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate('/roles')}
              className="rounded-full"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="font-bold text-xl sm:text-2xl text-gray-900">
                Crear Evento
              </h1>
              <p className="text-sm sm:text-base text-gray-600">
                Configura tu quiz en vivo
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-6 pb-24">
        {/* Event Name */}
        <Card className="p-5 sm:p-6">
          <div className="space-y-4">
            <div>
              <Label htmlFor="eventName" className="text-base font-semibold">
                Nombre del evento
              </Label>
              <p className="text-sm text-gray-600 mb-3">
                Este nombre será visible para todos los participantes
              </p>
              <Input
                id="eventName"
                placeholder="Ej: Sesión de Cardiología - Marzo 2026"
                value={eventName}
                onChange={(e) => setEventName(e.target.value)}
                className="text-base"
              />
            </div>
          </div>
        </Card>

        {/* Quiz Selection */}
        <div>
          <h2 className="font-semibold text-gray-900 mb-3 text-base sm:text-lg">
            Selecciona un caso clínico
          </h2>
          <div className="grid gap-3">
            {quizTemplates.map((quiz) => (
              <Card
                key={quiz.id}
                className={`p-4 sm:p-5 cursor-pointer transition-all border-2 ${
                  selectedQuiz === quiz.id
                    ? 'border-teal-500 bg-teal-50 shadow-md'
                    : 'border-gray-200 hover:border-teal-300 hover:shadow-sm'
                }`}
                onClick={() => setSelectedQuiz(quiz.id)}
              >
                <div className="flex items-start gap-4">
                  <div className="text-4xl flex-shrink-0">{quiz.icon}</div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 text-base sm:text-lg mb-1">
                      {quiz.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3">{quiz.category}</p>
                    
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline" className="text-xs">
                        <Play className="w-3 h-3 mr-1" />
                        {quiz.questions} preguntas
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        <Clock className="w-3 h-3 mr-1" />
                        {quiz.duration}
                      </Badge>
                      <Badge className={getDifficultyColor(quiz.difficulty)}>
                        {quiz.difficulty}
                      </Badge>
                    </div>
                  </div>
                  
                  {selectedQuiz === quiz.id && (
                    <div className="flex-shrink-0 w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">✓</span>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Info Card */}
        <Card className="p-4 sm:p-5 bg-blue-50 border-blue-200">
          <div className="flex gap-3">
            <div className="text-2xl">💡</div>
            <div>
              <h3 className="font-semibold text-gray-900 text-sm mb-1">
                ¿Cómo funciona?
              </h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>1. Crea el evento y selecciona un quiz</li>
                <li>2. Genera un código QR para compartir</li>
                <li>3. Los participantes escanean el QR para unirse</li>
                <li>4. Inicia el quiz cuando todos estén listos</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Create Button */}
        <div className="fixed bottom-6 left-0 right-0 px-4 sm:relative sm:bottom-auto sm:px-0">
          <div className="max-w-2xl mx-auto">
            <Button
              size="lg"
              className="w-full shadow-lg"
              disabled={!eventName || !selectedQuiz}
              onClick={handleCreateEvent}
            >
              <Plus className="w-5 h-5 mr-2" />
              Crear evento y generar QR
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
