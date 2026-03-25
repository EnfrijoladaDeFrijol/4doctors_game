import { Flame } from 'lucide-react';
import { Card } from './ui/card';

interface StreakCardProps {
  days: number;
}

export function StreakCard({ days }: StreakCardProps) {
  return (
    <Card className="p-6 bg-gradient-to-br from-orange-50 to-yellow-50 border border-orange-100 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">Días en racha</p>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-orange-600">{days}</span>
            <span className="text-sm text-gray-500">días</span>
          </div>
        </div>
        <div className="bg-orange-500 rounded-full p-3">
          <Flame className="w-8 h-8 text-white" fill="currentColor" />
        </div>
      </div>
    </Card>
  );
}
