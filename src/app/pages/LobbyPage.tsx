import { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router';
import { ArrowLeft, Users, Clock, CheckCircle, Play, QrCode, Share2 } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { Progress } from '../components/ui/progress';

export function LobbyPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { role } = useParams<{ role: 'participant' | 'organizer' }>();
  const { eventName, quizId, eventCode } = location.state || { 
    eventName: 'Síndrome Coronario Agudo', 
    quizId: 'coronario',
    eventCode: 'EVT-ABC123'
  };
  
  const [participants, setParticipants] = useState([
    { id: 1, name: 'Dr. Juan Pérez', ready: true, avatar: '👨‍⚕️' },
    { id: 2, name: 'Dra. María García', ready: true, avatar: '👩‍⚕️' },
    { id: 3, name: 'Dr. Carlos López', ready: false, avatar: '👨‍⚕️' },
    { id: 4, name: 'Dra. Ana Martínez', ready: true, avatar: '👩‍⚕️' },
  ]);

  const isOrganizer = role === 'organizer';
  const readyCount = participants.filter(p => p.ready).length;
  const allReady = participants.length > 0 && readyCount === participants.length;

  useEffect(() => {
    // Simular que los participantes se van marcando como listos
    if (!isOrganizer) return;
    
    const interval = setInterval(() => {
      setParticipants(prev => {
        const notReady = prev.find(p => !p.ready);
        if (!notReady) {
          clearInterval(interval);
          return prev;
        }
        return prev.map(p => 
          p.id === notReady.id ? { ...p, ready: true } : p
        );
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [isOrganizer]);

  // Simular inicio automático del quiz para participante (después de 8 segundos)
  useEffect(() => {
    if (!isOrganizer) {
      const timer = setTimeout(() => {
        navigate(`/${role}/game`);
      }, 8000);
      
      return () => clearTimeout(timer);
    }
  }, [isOrganizer, navigate, role]);

  const handleStartQuiz = () => {
    navigate(`/${role}/game`);
  };

  const handleShowQR = () => {
    navigate('/organizer/event-qr', { state: { eventName, quizId } });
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
            <div className="flex-1 min-w-0">
              <h1 className="font-bold text-xl sm:text-2xl text-gray-900 truncate">Sala de Espera</h1>
              <p className="text-sm sm:text-base text-gray-600 truncate">
                {isOrganizer ? 'Esperando participantes' : 'Esperando inicio del quiz'}
              </p>
            </div>
            {isOrganizer && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleShowQR}
              >
                <QrCode className="w-4 h-4 mr-2" />
                Ver QR
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6 space-y-6 pb-24">
        {/* Event Info */}
        <Card className="p-6 sm:p-8 bg-gradient-to-br from-teal-500 to-teal-600 border-0 shadow-lg">
          <div className="text-center space-y-3">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto">
              <span className="text-3xl">🩺</span>
            </div>
            <div>
              <h2 className="text-white font-bold text-xl sm:text-2xl mb-1">
                {eventName || 'Caso Clínico: Síndrome Coronario Agudo'}
              </h2>
              <p className="text-teal-100 text-sm sm:text-base">
                Evento de Cardiología - Marzo 2026
              </p>
              {isOrganizer && eventCode && (
                <div className="mt-3 inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
                  <span className="text-white text-sm">Código:</span>
                  <span className="text-white font-mono font-bold">{eventCode}</span>
                </div>
              )}
            </div>
          </div>
        </Card>

        {/* Moderator/Organizer Info */}
        <Card className="p-5">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-2xl">👨‍⚕️</span>
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-1">
                Dr. Roberto Sánchez
              </h3>
              <p className="text-sm text-gray-600 mb-2">
                Cardiólogo - Moderador del evento
              </p>
              <Card className="p-3 bg-blue-50 border-blue-200">
                <p className="text-sm text-gray-700">
                  "Bienvenidos al caso de síndrome coronario agudo. Trabajaremos juntos en el diagnóstico y manejo de este paciente crítico."
                </p>
              </Card>
            </div>
          </div>
        </Card>

        {/* Participants Status */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2">
              <Users className="w-5 h-5 text-teal-600" />
              Participantes
            </h3>
            <Badge className={allReady ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
              {readyCount}/{participants.length} listos
            </Badge>
          </div>

          <div className="space-y-3 mb-4">
            {participants.map((participant) => (
              <div
                key={participant.id}
                className={`flex items-center justify-between p-3 rounded-lg ${
                  participant.ready ? 'bg-green-50 border border-green-200' : 'bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className="bg-teal-100">
                      {participant.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {participant.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {participant.ready ? 'Listo' : 'Preparándose...'}
                    </p>
                  </div>
                </div>
                {participant.ready && (
                  <CheckCircle className="w-5 h-5 text-green-600" />
                )}
              </div>
            ))}
          </div>

          <Progress value={(readyCount / participants.length) * 100} className="h-2" />
        </Card>

        {/* Quiz Info */}
        <Card className="p-5 bg-gradient-to-br from-orange-50 to-yellow-50 border-orange-200">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-orange-500 rounded-lg p-2">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900">Información del Quiz</h3>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-gray-600">Preguntas</p>
              <p className="font-semibold text-gray-900">8 preguntas</p>
            </div>
            <div>
              <p className="text-gray-600">Tiempo por pregunta</p>
              <p className="font-semibold text-gray-900">30 segundos</p>
            </div>
            <div>
              <p className="text-gray-600">Categoría</p>
              <p className="font-semibold text-gray-900">Cardiología</p>
            </div>
            <div>
              <p className="text-gray-600">Dificultad</p>
              <p className="font-semibold text-gray-900">Avanzado</p>
            </div>
          </div>
        </Card>

        {/* Start Button (Organizer) or Waiting (Participant) */}
        {isOrganizer ? (
          <div className="space-y-3">
            <Button
              size="lg"
              className="w-full bg-teal-600 hover:bg-teal-700"
              disabled={!allReady}
              onClick={handleStartQuiz}
            >
              <Play className="w-5 h-5 mr-2" />
              Iniciar Quiz
            </Button>
            {!allReady && (
              <p className="text-center text-sm text-gray-500">
                Esperando a que todos los participantes estén listos
              </p>
            )}
          </div>
        ) : (
          <Card className="p-6 text-center border-dashed border-2">
            <div className="animate-pulse mb-3">
              <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mx-auto">
                <Clock className="w-6 h-6 text-teal-600" />
              </div>
            </div>
            <p className="font-semibold text-gray-900 mb-1">
              Esperando inicio...
            </p>
            <p className="text-sm text-gray-600">
              El organizador iniciará el quiz cuando todos estén listos
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}