import { Award } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

interface ProfileCardProps {
  name: string;
  subtitle: string;
  level: string;
  avatarUrl?: string;
}

export function ProfileCard({ name, subtitle, level, avatarUrl }: ProfileCardProps) {
  return (
    <Card className="p-6 bg-white shadow-sm border border-gray-100">
      <div className="flex items-center gap-4">
        <Avatar className="w-16 h-16 border-2 border-teal-500">
          <AvatarImage src={avatarUrl} alt={name} />
          <AvatarFallback className="bg-teal-100 text-teal-700">
            {name.split(' ').map(n => n[0]).join('')}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <h2 className="font-semibold text-gray-900">{name}</h2>
          <p className="text-sm text-gray-600">{subtitle}</p>
        </div>
        <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200 hover:bg-yellow-100 flex items-center gap-1">
          <Award className="w-3 h-3" />
          {level}
        </Badge>
      </div>
    </Card>
  );
}
