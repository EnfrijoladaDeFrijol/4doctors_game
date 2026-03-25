import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ArrowLeft, Clock, Heart, CheckCircle, XCircle } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';

export function CaseDetailPage() {
  const navigate = useNavigate();
  const { caseId } = useParams();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const caseData = {
    id: caseId,
    title: 'Paciente con dolor torácico agudo',
    category: 'Cardiología',
    difficulty: 'Difícil',
    description: 'Paciente masculino de 58 años acude a urgencias...',
    totalQuestions: 5,
  };

  const questions = [
    {
      id: 1,
      question: '¿Cuál es el diagnóstico más probable según los síntomas presentados?',
      patientInfo: 'Paciente masculino de 58 años con dolor torácico opresivo de 2 horas de evolución, irradiado a brazo izquierdo. Antecedentes: HTA, fumador. Signos vitales: PA 150/95, FC 98, FR 20.',
      options: [
        'Infarto agudo de miocardio',
        'Angina estable',
        'Pericarditis aguda',
        'Disección aórtica',
      ],
      correctAnswer: 0,
      explanation: 'El dolor torácico opresivo irradiado a brazo izquierdo con factores de riesgo cardiovascular sugiere fuertemente IAM.',
    },
    {
      id: 2,
      question: '¿Qué prueba diagnóstica solicitarías de forma inmediata?',
      options: [
        'Radiografía de tórax',
        'Electrocardiograma',
        'Ecocardiograma',
        'TC de tórax con contraste',
      ],
      correctAnswer: 1,
      explanation: 'El ECG es la prueba inicial más importante en sospecha de síndrome coronario agudo.',
    },
  ];

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / caseData.totalQuestions) * 100;

  const handleAnswerSelect = (index: number) => {
    setSelectedAnswer(index);
  };

  const handleSubmitAnswer = () => {
    setShowResult(true);
  };

  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      // Finish case
      navigate('/play/results');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate('/play')}
              className="rounded-full"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                {caseData.difficulty}
              </Badge>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsFavorite(!isFavorite)}
                className="rounded-full"
              >
                <Heart
                  className={`w-5 h-5 ${isFavorite ? 'fill-pink-500 text-pink-500' : 'text-gray-400'}`}
                />
              </Button>
            </div>
          </div>
          
          <div className="mb-3">
            <h1 className="font-bold text-lg text-gray-900">{caseData.title}</h1>
            <p className="text-sm text-gray-600">{caseData.category}</p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">
                Pregunta {currentQuestion + 1} de {caseData.totalQuestions}
              </span>
              <div className="flex items-center gap-1 text-gray-500">
                <Clock className="w-4 h-4" />
                <span>3:24</span>
              </div>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 py-6 space-y-4 pb-24">
        {/* Patient Info */}
        {question.patientInfo && (
          <Card className="p-4 bg-blue-50 border-blue-200">
            <h3 className="font-semibold text-gray-900 mb-2 text-sm">📋 Información del paciente</h3>
            <p className="text-sm text-gray-700 leading-relaxed">{question.patientInfo}</p>
          </Card>
        )}

        {/* Question */}
        <Card className="p-5">
          <h2 className="font-semibold text-gray-900 mb-4">{question.question}</h2>
          
          <div className="space-y-3">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrect = index === question.correctAnswer;
              const showCorrect = showResult && isCorrect;
              const showIncorrect = showResult && isSelected && !isCorrect;

              return (
                <button
                  key={index}
                  onClick={() => !showResult && handleAnswerSelect(index)}
                  disabled={showResult}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                    showCorrect
                      ? 'border-green-500 bg-green-50'
                      : showIncorrect
                      ? 'border-red-500 bg-red-50'
                      : isSelected
                      ? 'border-teal-500 bg-teal-50'
                      : 'border-gray-200 bg-white hover:border-teal-300'
                  } ${showResult ? 'cursor-default' : 'cursor-pointer'}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900">{option}</span>
                    {showCorrect && <CheckCircle className="w-5 h-5 text-green-600" />}
                    {showIncorrect && <XCircle className="w-5 h-5 text-red-600" />}
                  </div>
                </button>
              );
            })}
          </div>
        </Card>

        {/* Explanation */}
        {showResult && (
          <Card className="p-5 bg-gradient-to-br from-teal-50 to-blue-50 border-teal-200">
            <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-teal-600" />
              Explicación
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">{question.explanation}</p>
          </Card>
        )}

        {/* Action Button */}
        <div className="fixed bottom-20 left-0 right-0 px-4 pb-4 bg-gradient-to-t from-gray-50 via-gray-50 to-transparent pt-6">
          <div className="max-w-md mx-auto">
            {!showResult ? (
              <Button
                size="lg"
                className="w-full"
                disabled={selectedAnswer === null}
                onClick={handleSubmitAnswer}
              >
                Verificar respuesta
              </Button>
            ) : (
              <Button
                size="lg"
                className="w-full bg-teal-600 hover:bg-teal-700"
                onClick={handleNextQuestion}
              >
                {currentQuestion < questions.length - 1 ? 'Siguiente pregunta' : 'Finalizar caso'}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
