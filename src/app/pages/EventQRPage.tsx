import { useNavigate, useLocation } from 'react-router';
import { QrCode, Users, Share2, Copy, CheckCircle } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { useState } from 'react';

export function EventQRPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { eventName, quizId } = location.state || { eventName: 'Evento de Medicina', quizId: 'default' };
  
  const [copied, setCopied] = useState(false);
  
  // Código del evento (simulado)
  const eventCode = 'EVT-' + Math.random().toString(36).substring(2, 8).toUpperCase();

  const handleCopyCode = () => {
    navigator.clipboard.writeText(eventCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: eventName,
          text: `Únete a mi evento en 4doctors: ${eventName}\nCódigo: ${eventCode}`,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    }
  };

  const handleStartWaiting = () => {
    navigate('/organizer/lobby', { state: { eventName, quizId, eventCode } });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-4">
          <div className="text-center">
            <h1 className="font-bold text-xl sm:text-2xl text-gray-900">
              Evento Creado
            </h1>
            <p className="text-sm sm:text-base text-gray-600">
              Comparte este QR con los participantes
            </p>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Event Info */}
        <Card className="p-6 sm:p-8 bg-gradient-to-br from-teal-500 to-teal-600 border-0 shadow-lg">
          <div className="text-center text-white space-y-2">
            <div className="text-4xl mb-2">🩺</div>
            <h2 className="font-bold text-xl sm:text-2xl">{eventName}</h2>
            <p className="text-teal-100 text-sm sm:text-base">
              Los participantes pueden unirse ahora
            </p>
          </div>
        </Card>

        {/* QR Code */}
        <Card className="p-8 sm:p-12">
          <div className="text-center space-y-4">
            <h3 className="font-semibold text-gray-900 text-lg">
              Código QR del evento
            </h3>
            
            {/* Simulated QR Code */}
            <div className="w-64 h-64 sm:w-80 sm:h-80 mx-auto bg-white border-4 border-gray-200 rounded-2xl flex items-center justify-center shadow-lg">
              <div className="space-y-4">
                <QrCode className="w-48 h-48 sm:w-56 sm:h-56 text-gray-800 mx-auto" />
                <div className="bg-gray-100 px-4 py-2 rounded-lg">
                  <p className="text-sm font-mono font-semibold text-gray-900">{eventCode}</p>
                </div>
              </div>
            </div>

            <p className="text-sm text-gray-600">
              Los participantes deben escanear este código para unirse
            </p>
          </div>
        </Card>

        {/* Event Code */}
        <Card className="p-5 sm:p-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900">Código del evento</h3>
              {copied && (
                <span className="text-sm text-green-600 flex items-center gap-1">
                  <CheckCircle className="w-4 h-4" />
                  Copiado
                </span>
              )}
            </div>
            <div className="flex gap-2">
              <div className="flex-1 bg-gray-100 rounded-lg px-4 py-3 font-mono font-bold text-xl text-center text-gray-900">
                {eventCode}
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={handleCopyCode}
                className="h-auto"
              >
                <Copy className="w-5 h-5" />
              </Button>
            </div>
            <p className="text-xs text-gray-500">
              Los participantes también pueden ingresar este código manualmente
            </p>
          </div>
        </Card>

        {/* Share Options */}
        <div className="grid sm:grid-cols-2 gap-3">
          <Button
            variant="outline"
            size="lg"
            onClick={handleShare}
            className="w-full"
          >
            <Share2 className="w-5 h-5 mr-2" />
            Compartir evento
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="w-full"
          >
            <QrCode className="w-5 h-5 mr-2" />
            Descargar QR
          </Button>
        </div>

        {/* Info */}
        <Card className="p-5 bg-yellow-50 border-yellow-200">
          <div className="flex gap-3">
            <div className="text-2xl">⚡</div>
            <div>
              <h3 className="font-semibold text-gray-900 text-sm mb-1">
                Mantén esta pantalla visible
              </h3>
              <p className="text-sm text-gray-700">
                Proyecta este QR en una pantalla para que los participantes puedan escanearlo fácilmente al ingresar.
              </p>
            </div>
          </div>
        </Card>

        {/* Start Button */}
        <div className="pt-4">
          <Button
            size="lg"
            className="w-full bg-teal-600 hover:bg-teal-700 shadow-lg"
            onClick={handleStartWaiting}
          >
            <Users className="w-5 h-5 mr-2" />
            Ir a sala de espera
          </Button>
        </div>
      </div>
    </div>
  );
}
