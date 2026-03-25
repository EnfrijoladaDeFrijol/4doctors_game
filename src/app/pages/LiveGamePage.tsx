import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ArrowLeft, Clock, Zap, CheckCircle, XCircle, Users, TrendingUp } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { Avatar, AvatarFallback } from '../components/ui/avatar';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  category: string;
}

interface ParticipantAnswer {
  participantId: number;
  participantName: string;
  avatar: string;
  answer: number | null;
  isCorrect: boolean | null;
  timeToAnswer: number; // en segundos
}

const questions: Question[] = [
  {
    id: 1,
    question: 'Paciente masculino de 58 años con dolor torácico opresivo de 2 horas de evolución, irradiado a brazo izquierdo y mandíbula. ECG muestra elevación del ST en derivaciones II, III y aVF. ¿Cuál es el diagnóstico más probable?',
    options: [
      'Infarto agudo de miocardio anterior',
      'Infarto agudo de miocardio inferior',
      'Pericarditis aguda',
      'Disección aórtica'
    ],
    correctAnswer: 1,
    category: 'Cardiología'
  },
  {
    id: 2,
    question: '¿Cuál es el manejo inicial más apropiado para este paciente?',
    options: [
      'Aspirina + Clopidogrel + Angioplastia primaria',
      'Solo observación',
      'Anticoagulación con warfarina',
      'Cirugía de bypass urgente'
    ],
    correctAnswer: 0,
    category: 'Cardiología'
  },
  {
    id: 3,
    question: 'El paciente presenta hipotensión (PA 80/50 mmHg) y ingurgitación yugular. ¿Qué complicación sospechas?',
    options: [
      'Shock cardiogénico',
      'Infarto del ventrículo derecho',
      'Taponamiento cardíaco',
      'Embolismo pulmonar'
    ],
    correctAnswer: 1,
    category: 'Cardiología'
  }
];

export function LiveGamePage() {
  const navigate = useNavigate();
  const { role } = useParams<{ role: 'participant' | 'organizer' }>();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);

  const isOrganizer = role === 'organizer';
  const totalQuestions = questions.length;
  const question = questions[currentQuestion];

  // Datos simulados de respuestas de participantes (solo para organizador)
  const [participantAnswers, setParticipantAnswers] = useState<ParticipantAnswer[]>([
    { participantId: 1, participantName: 'Dr. Juan Pérez', avatar: '👨‍⚕️', answer: null, isCorrect: null, timeToAnswer: 0 },
    { participantId: 2, participantName: 'Dra. María García', avatar: '👩‍⚕️', answer: null, isCorrect: null, timeToAnswer: 0 },
    { participantId: 3, participantName: 'Dr. Carlos López', avatar: '👨‍⚕️', answer: null, isCorrect: null, timeToAnswer: 0 },
    { participantId: 4, participantName: 'Dra. Ana Martínez', avatar: '👩‍⚕️', answer: null, isCorrect: null, timeToAnswer: 0 },
  ]);

  const [showAnswers, setShowAnswers] = useState(false);

  // Timer
  useEffect(() => {
    if (timeLeft <= 0) {
      if (!showFeedback) {
        handleTimeUp();
      }
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft, showFeedback]);

  // Simular respuestas de participantes para el organizador
  useEffect(() => {
    if (!isOrganizer) return;

    const timer = setTimeout(() => {
      setShowAnswers(true);
      
      // Simular respuestas llegando
      const answersInterval = setInterval(() => {
        setParticipantAnswers(prev => {
          const unanswered = prev.find(p => p.answer === null);
          if (!unanswered) {
            clearInterval(answersInterval);
            return prev;
          }

          return prev.map(p => {
            if (p.participantId === unanswered.participantId) {
              const randomAnswer = Math.floor(Math.random() * question.options.length);
              const isCorrect = randomAnswer === question.correctAnswer;
              return {
                ...p,
                answer: randomAnswer,
                isCorrect,
                timeToAnswer: Math.floor(Math.random() * 15) + 5
              };
            }
            return p;
          });
        });
      }, 2000);

      return () => clearInterval(answersInterval);
    }, 3000);

    return () => clearTimeout(timer);
  }, [currentQuestion, isOrganizer, question.options.length, question.correctAnswer]);

  const handleTimeUp = () => {
    if (isOrganizer) {
      // El organizador no responde, solo observa
      return;
    }
    
    if (selectedAnswer === null) {
      setStreak(0);
    }
    setShowFeedback(true);
  };

  const handleAnswer = (answerIndex: number) => {
    if (showFeedback || isOrganizer) return;
    
    setSelectedAnswer(answerIndex);
    setShowFeedback(true);

    const isCorrect = answerIndex === question.correctAnswer;
    if (isCorrect) {
      const timeBonus = Math.floor(timeLeft * 10);
      const streakBonus = streak * 50;
      setScore(prev => prev + 100 + timeBonus + streakBonus);
      setStreak(prev => prev + 1);
    } else {
      setStreak(0);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
      setShowAnswers(false);
      setTimeLeft(30);
      
      // Reset participant answers for organizer
      if (isOrganizer) {
        setParticipantAnswers(prev => prev.map(p => ({
          ...p,
          answer: null,
          isCorrect: null,
          timeToAnswer: 0
        })));
      }
    } else {
      navigate(`/${role}/results`);
    }
  };

  const getTimerColor = () => {
    if (timeLeft > 20) return 'text-green-600';
    if (timeLeft > 10) return 'text-yellow-600';
    return 'text-red-600 animate-pulse';
  };

  const getAnsweredCount = () => {
    return participantAnswers.filter(p => p.answer !== null).length;
  };

  const getCorrectCount = () => {
    return participantAnswers.filter(p => p.isCorrect === true).length;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Timer */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center justify-between mb-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate(`/${role}/lobby`)}
              className="rounded-full"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            
            {/* Timer */}
            <div className={`flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full ${getTimerColor()}`}>
              <Clock className="w-5 h-5" />
              <span className="font-bold text-xl tabular-nums">
                {String(timeLeft).padStart(2, '0')}s
              </span>
            </div>

            <div className="flex items-center gap-2">
              {isOrganizer ? (
                <Badge className="bg-purple-100 text-purple-800">
                  <Users className="w-3 h-3 mr-1" />
                  Vista Organizador
                </Badge>
              ) : (
                <Badge className="bg-teal-100 text-teal-800">
                  {score} pts
                </Badge>
              )}
            </div>
          </div>

          {/* Progress */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">
                Pregunta {currentQuestion + 1} de {totalQuestions}
              </span>
              {!isOrganizer && streak > 0 && (
                <Badge className="bg-orange-100 text-orange-800 flex items-center gap-1">
                  <Zap className="w-3 h-3" fill="currentColor" />
                  {streak}x racha
                </Badge>
              )}
            </div>
            <Progress value={((currentQuestion + 1) / totalQuestions) * 100} className="h-2" />
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6 space-y-4 pb-24">
        {/* Question */}
        <Card className="p-6 sm:p-8">
          <div className="mb-4">
            <Badge variant="outline" className="mb-3">
              {question.category}
            </Badge>
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 leading-relaxed">
              {question.question}
            </h2>
          </div>
        </Card>

        {/* PARTICIPANT VIEW: Answer Options */}
        {!isOrganizer && (
          <div className="space-y-3">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrect = index === question.correctAnswer;
              const showCorrect = showFeedback && isCorrect;
              const showWrong = showFeedback && isSelected && !isCorrect;

              return (
                <Card
                  key={index}
                  className={`p-4 sm:p-5 cursor-pointer transition-all border-2 ${
                    showCorrect
                      ? 'bg-green-50 border-green-500'
                      : showWrong
                      ? 'bg-red-50 border-red-500'
                      : isSelected
                      ? 'border-teal-500 bg-teal-50'
                      : 'border-gray-200 hover:border-teal-300 hover:shadow-sm'
                  } ${showFeedback ? 'cursor-default' : ''}`}
                  onClick={() => handleAnswer(index)}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm flex-shrink-0 ${
                        showCorrect
                          ? 'bg-green-500 text-white'
                          : showWrong
                          ? 'bg-red-500 text-white'
                          : isSelected
                          ? 'bg-teal-500 text-white'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {String.fromCharCode(65 + index)}
                    </div>
                    <p className="flex-1 text-sm sm:text-base text-gray-900">{option}</p>
                    {showCorrect && <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />}
                    {showWrong && <XCircle className="w-6 h-6 text-red-600 flex-shrink-0" />}
                  </div>
                </Card>
              );
            })}
          </div>
        )}

        {/* ORGANIZER VIEW: Participant Responses */}
        {isOrganizer && (
          <>
            {/* Stats Overview */}
            <div className="grid grid-cols-3 gap-3">
              <Card className="p-4 text-center">
                <Users className="w-6 h-6 text-blue-600 mx-auto mb-1" />
                <p className="text-2xl font-bold text-gray-900">{participantAnswers.length}</p>
                <p className="text-xs text-gray-600">Participantes</p>
              </Card>
              <Card className="p-4 text-center">
                <TrendingUp className="w-6 h-6 text-purple-600 mx-auto mb-1" />
                <p className="text-2xl font-bold text-gray-900">{getAnsweredCount()}</p>
                <p className="text-xs text-gray-600">Respondieron</p>
              </Card>
              <Card className="p-4 text-center">
                <CheckCircle className="w-6 h-6 text-green-600 mx-auto mb-1" />
                <p className="text-2xl font-bold text-gray-900">{getCorrectCount()}</p>
                <p className="text-xs text-gray-600">Correctas</p>
              </Card>
            </div>

            {/* Correct Answer Display */}
            {showAnswers && (
              <Card className="p-5 bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Respuesta correcta:</h3>
                    <p className="text-sm text-gray-800">
                      <span className="font-bold">{String.fromCharCode(65 + question.correctAnswer)}.</span>{' '}
                      {question.options[question.correctAnswer]}
                    </p>
                  </div>
                </div>
              </Card>
            )}

            {/* Participant Answers */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Users className="w-5 h-5 text-teal-600" />
                Respuestas en vivo
              </h3>
              <div className="space-y-3">
                {participantAnswers.map((participant) => (
                  <Card
                    key={participant.participantId}
                    className={`p-4 ${
                      participant.answer === null
                        ? 'bg-gray-50'
                        : participant.isCorrect
                        ? 'bg-green-50 border-green-200'
                        : 'bg-red-50 border-red-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 flex-1">
                        <Avatar className="w-10 h-10">
                          <AvatarFallback className="bg-teal-100">
                            {participant.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {participant.participantName}
                          </p>
                          {participant.answer !== null ? (
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant="outline" className="text-xs">
                                Opción {String.fromCharCode(65 + participant.answer)}
                              </Badge>
                              <span className="text-xs text-gray-500">
                                {participant.timeToAnswer}s
                              </span>
                            </div>
                          ) : (
                            <p className="text-xs text-gray-500 mt-1">Pensando...</p>
                          )}
                        </div>
                      </div>
                      <div className="flex-shrink-0">
                        {participant.answer === null ? (
                          <div className="w-8 h-8 bg-gray-200 rounded-full animate-pulse" />
                        ) : participant.isCorrect ? (
                          <CheckCircle className="w-8 h-8 text-green-600" />
                        ) : (
                          <XCircle className="w-8 h-8 text-red-600" />
                        )}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Feedback for Participant */}
        {!isOrganizer && showFeedback && (
          <Card className={`p-5 ${
            selectedAnswer === question.correctAnswer
              ? 'bg-green-50 border-green-200'
              : 'bg-red-50 border-red-200'
          }`}>
            <div className="flex items-start gap-3">
              {selectedAnswer === question.correctAnswer ? (
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
              ) : (
                <XCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
              )}
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  {selectedAnswer === question.correctAnswer
                    ? '¡Correcto! 🎉'
                    : selectedAnswer === null
                    ? 'Tiempo agotado ⏰'
                    : 'Incorrecto 😔'}
                </h3>
                <p className="text-sm text-gray-700">
                  {selectedAnswer === question.correctAnswer
                    ? `+${100 + Math.floor(timeLeft * 10)} puntos`
                    : `La respuesta correcta era: ${String.fromCharCode(65 + question.correctAnswer)}`}
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Next Button */}
        {((showFeedback && !isOrganizer) || (isOrganizer && getAnsweredCount() === participantAnswers.length && showAnswers)) && (
          <div className="fixed bottom-6 left-0 right-0 px-4 sm:relative sm:bottom-auto sm:px-0 sm:pt-2">
            <Button
              size="lg"
              className="w-full shadow-lg"
              onClick={handleNextQuestion}
            >
              {currentQuestion < totalQuestions - 1 ? 'Siguiente pregunta →' : 'Ver resultados'}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}