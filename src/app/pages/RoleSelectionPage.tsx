import { useNavigate } from 'react-router';
import { Users, UserCog } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';

export function RoleSelectionPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-blue-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full space-y-6">
        {/* Logo & Title */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <span className="text-white font-bold text-3xl sm:text-4xl">4D</span>
          </div>
          <h1 className="font-bold text-3xl sm:text-4xl text-gray-900 mb-2">4doctors</h1>
          <p className="text-gray-600 text-sm sm:text-base">Selecciona tu rol para comenzar</p>
        </div>

        {/* Role Cards */}
        <div className="grid md:grid-cols-2 gap-4">
          {/* Participant Card */}
          <Card 
            className="p-6 sm:p-8 cursor-pointer hover:shadow-xl transition-all border-2 border-transparent hover:border-teal-500"
            onClick={() => navigate('/participant/scan-qr')}
          >
            <div className="flex flex-col items-center text-center gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-teal-100 rounded-xl flex items-center justify-center">
                <Users className="w-8 h-8 sm:w-10 sm:h-10 text-teal-600" />
              </div>
              <div>
                <h2 className="font-bold text-xl sm:text-2xl text-gray-900 mb-2">Participante</h2>
                <p className="text-sm sm:text-base text-gray-600 mb-4">
                  Únete a un evento, resuelve casos clínicos y compite en tiempo real
                </p>
                <ul className="space-y-1 text-xs sm:text-sm text-gray-500 text-left">
                  <li>✓ Escanea QR para acceder</li>
                  <li>✓ Responde preguntas en tiempo real</li>
                  <li>✓ Compite en el ranking</li>
                </ul>
              </div>
            </div>
          </Card>

          {/* Organizer Card */}
          <Card 
            className="p-6 sm:p-8 cursor-pointer hover:shadow-xl transition-all border-2 border-transparent hover:border-purple-500"
            onClick={() => navigate('/organizer/create')}
          >
            <div className="flex flex-col items-center text-center gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-purple-100 rounded-xl flex items-center justify-center">
                <UserCog className="w-8 h-8 sm:w-10 sm:h-10 text-purple-600" />
              </div>
              <div>
                <h2 className="font-bold text-xl sm:text-2xl text-gray-900 mb-2">Organizador</h2>
                <p className="text-sm sm:text-base text-gray-600 mb-4">
                  Crea y gestiona eventos, controla el quiz y supervisa participantes
                </p>
                <ul className="space-y-1 text-xs sm:text-sm text-gray-500 text-left">
                  <li>✓ Gestiona eventos en vivo</li>
                  <li>✓ Controla inicio del quiz</li>
                  <li>✓ Supervisa estadísticas</li>
                </ul>
              </div>
            </div>
          </Card>
        </div>

        {/* Practice Mode */}
        <div className="text-center pt-4">
          <Button
            variant="ghost"
            className="text-gray-600 hover:text-teal-600 text-sm sm:text-base"
            onClick={() => navigate('/')}
          >
            O practica en modo individual →
          </Button>
        </div>
      </div>
    </div>
  );
}