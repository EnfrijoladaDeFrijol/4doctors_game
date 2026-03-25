import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { QrCode, ArrowLeft, AlertCircle, CheckCircle } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';

export function ScanQRPage() {
  const navigate = useNavigate();
  const { role } = useParams<{ role: 'participant' | 'organizer' }>();
  const [isScanning, setIsScanning] = useState(true);
  const [qrValid, setQrValid] = useState<boolean | null>(null);
  const [showManualEntry, setShowManualEntry] = useState(false);
  const [manualData, setManualData] = useState({ name: '', cedula: '' });

  const isParticipant = role === 'participant';

  const handleSimulateScan = () => {
    setIsScanning(false);
    // Simular validación
    setTimeout(() => {
      const valid = Math.random() > 0.3; // 70% de éxito
      setQrValid(valid);
      
      if (valid) {
        setTimeout(() => {
          navigate(`/${role}/lobby`);
        }, 1500);
      }
    }, 1000);
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simular validación de datos manuales
    if (manualData.name && manualData.cedula) {
      navigate(`/${role}/lobby`);
    }
  };

  const handleTryAgain = () => {
    setIsScanning(true);
    setQrValid(null);
    setShowManualEntry(false);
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
                {isParticipant ? 'Acceso al Evento' : 'Gestión de Evento'}
              </h1>
              <p className="text-sm sm:text-base text-gray-600">
                {isParticipant ? 'Escanea el QR del evento' : 'Escanea QR de participantes'}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {!showManualEntry ? (
          <>
            {/* QR Scanner */}
            <Card className="p-8">
              <div className="text-center space-y-6">
                {/* Scanner Frame */}
                <div className="relative">
                  <div className={`w-64 h-64 mx-auto border-4 rounded-2xl flex items-center justify-center ${
                    qrValid === null 
                      ? 'border-gray-300 border-dashed bg-gray-50' 
                      : qrValid 
                      ? 'border-green-500 bg-green-50'
                      : 'border-red-500 bg-red-50'
                  }`}>
                    {qrValid === null && (
                      <QrCode className="w-24 h-24 text-gray-400" />
                    )}
                    {qrValid === true && (
                      <CheckCircle className="w-24 h-24 text-green-600" />
                    )}
                    {qrValid === false && (
                      <AlertCircle className="w-24 h-24 text-red-600" />
                    )}
                  </div>
                  
                  {/* Scanning Animation */}
                  {isScanning && qrValid === null && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-64 h-1 bg-teal-500 animate-pulse"></div>
                    </div>
                  )}
                </div>

                {/* Status Messages */}
                {qrValid === null && isScanning && (
                  <div>
                    <p className="font-semibold text-gray-900">
                      Posiciona el código QR
                    </p>
                    <p className="text-sm text-gray-600">
                      Mantén el código dentro del marco
                    </p>
                  </div>
                )}

                {qrValid === true && (
                  <div>
                    <p className="font-semibold text-green-700">
                      ✓ Código verificado
                    </p>
                    <p className="text-sm text-gray-600">
                      Accediendo al evento...
                    </p>
                  </div>
                )}

                {qrValid === false && (
                  <div>
                    <p className="font-semibold text-red-700">
                      ✗ Código no válido
                    </p>
                    <p className="text-sm text-gray-600">
                      El código QR no pudo ser validado
                    </p>
                  </div>
                )}

                {/* Actions */}
                {qrValid === null && (
                  <Button
                    size="lg"
                    className="w-full"
                    onClick={handleSimulateScan}
                    disabled={!isScanning}
                  >
                    Simular escaneo HECHO POR JAVISREX
                  </Button>
                )}

                {qrValid === false && (
                  <div className="space-y-3">
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={handleTryAgain}
                    >
                      Intentar nuevamente
                    </Button>
                    {isParticipant && (
                      <Button
                        variant="ghost"
                        className="w-full text-teal-600"
                        onClick={() => setShowManualEntry(true)}
                      >
                        Ingresar datos manualmente
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </Card>

            {/* Info Card */}
            <Card className="p-4 bg-blue-50 border-blue-200">
              <div className="flex gap-3">
                <div className="text-2xl">💡</div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm mb-1">
                    {isParticipant ? 'Consejo' : 'Información'}
                  </h3>
                  <p className="text-sm text-gray-700">
                    {isParticipant 
                      ? 'Solicita el código QR del evento al organizador para acceder'
                      : 'Escanea los códigos QR de los participantes para registrar su ingreso al evento'}
                  </p>
                </div>
              </div>
            </Card>
          </>
        ) : (
          /* Manual Entry Form */
          <Card className="p-6">
            <div className="space-y-4">
              <div className="text-center mb-4">
                <h2 className="font-bold text-xl text-gray-900 mb-1">
                  Ingreso Manual
                </h2>
                <p className="text-sm text-gray-600">
                  Completa tus datos para acceder
                </p>
              </div>

              <form onSubmit={handleManualSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name">Nombre completo</Label>
                  <Input
                    id="name"
                    placeholder="Ej: Dr. Juan Pérez"
                    value={manualData.name}
                    onChange={(e) => setManualData({ ...manualData, name: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="cedula">Cédula</Label>
                  <Input
                    id="cedula"
                    placeholder="Ej: 1234567890"
                    value={manualData.cedula}
                    onChange={(e) => setManualData({ ...manualData, cedula: e.target.value })}
                    required
                  />
                </div>

                <div className="pt-2 space-y-2">
                  <Button type="submit" size="lg" className="w-full">
                    Validar e ingresar 
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    className="w-full"
                    onClick={handleTryAgain}
                  >
                    Volver al escaneo
                  </Button>
                </div>
              </form>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}