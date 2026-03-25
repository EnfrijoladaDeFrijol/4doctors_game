import { LucideIcon } from 'lucide-react';
import { Card } from './ui/card';

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  iconColor?: string;
  iconBgColor?: string;
  className?: string;
}

export function StatCard({ 
  icon: Icon, 
  label, 
  value, 
  iconColor = 'text-teal-600',
  iconBgColor = 'bg-teal-100',
  className = ''
}: StatCardProps) {
  return (
    <Card className={`p-4 sm:p-5 ${className}`}>
      <div className="flex items-center gap-3">
        <div className={`${iconBgColor} rounded-lg p-2 sm:p-3 flex-shrink-0`}>
          <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${iconColor}`} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs sm:text-sm text-gray-600 mb-1">{label}</p>
          <p className="text-xl sm:text-2xl font-bold text-gray-900 truncate">{value}</p>
        </div>
      </div>
    </Card>
  );
}