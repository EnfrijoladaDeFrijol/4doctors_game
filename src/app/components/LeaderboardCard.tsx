import { Trophy, ChevronRight } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';

interface LeaderboardEntry {
  rank: number;
  name: string;
  points: number;
  isCurrentUser?: boolean;
}

interface LeaderboardCardProps {
  entries: LeaderboardEntry[];
  onViewMore?: () => void;
}

export function LeaderboardCard({ entries, onViewMore }: LeaderboardCardProps) {
  const getMedalColor = (rank: number) => {
    switch (rank) {
      case 1: return 'text-yellow-500';
      case 2: return 'text-gray-400';
      case 3: return 'text-orange-600';
      default: return 'text-gray-400';
    }
  };

  return (
    <Card className="p-5 bg-white shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900 flex items-center gap-2">
          <Trophy className="w-5 h-5 text-teal-600" />
          Clasificación Global
        </h3>
      </div>
      
      <div className="space-y-3">
        {entries.map((entry) => (
          <div
            key={entry.rank}
            className={`flex items-center justify-between p-3 rounded-lg ${
              entry.isCurrentUser 
                ? 'bg-teal-50 border border-teal-200' 
                : 'bg-gray-50'
            }`}
          >
            <div className="flex items-center gap-3">
              <Trophy className={`w-5 h-5 ${getMedalColor(entry.rank)}`} />
              <div>
                <p className={`text-sm font-medium ${
                  entry.isCurrentUser ? 'text-teal-900' : 'text-gray-900'
                }`}>
                  {entry.name}
                </p>
                <p className="text-xs text-gray-500">#{entry.rank}</p>
              </div>
            </div>
            <p className="font-semibold text-gray-900">{entry.points.toLocaleString()}</p>
          </div>
        ))}
      </div>

      {onViewMore && (
        <Button
          variant="ghost"
          className="w-full mt-4 text-teal-600 hover:text-teal-700 hover:bg-teal-50"
          onClick={onViewMore}
        >
          Ver clasificación completa
          <ChevronRight className="w-4 h-4 ml-1" />
        </Button>
      )}
    </Card>
  );
}
