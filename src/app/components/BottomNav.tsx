import { Home, Play, Heart, BarChart3 } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router';

export function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const tabs = [
    { id: 'home', label: 'Inicio', icon: Home, path: '/' },
    { id: 'play', label: 'Jugar', icon: Play, path: '/play' },
    { id: 'favorites', label: 'Favoritos', icon: Heart, path: '/favorites' },
    { id: 'stats', label: 'Ranking', icon: BarChart3, path: '/stats' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50 md:relative md:shadow-none md:border-0 md:bg-transparent md:mt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-around py-2 md:py-0">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = location.pathname === tab.path || 
                             (tab.path !== '/' && location.pathname.startsWith(tab.path));
              
              return (
                <button
                  key={tab.id}
                  onClick={() => navigate(tab.path)}
                  className={`flex flex-col items-center gap-1 py-2 px-3 rounded-lg transition-colors md:flex-row md:px-6 md:py-3 md:gap-2 ${
                    isActive 
                      ? 'text-teal-600 md:bg-teal-50' 
                      : 'text-gray-500 hover:text-gray-700 md:hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-6 h-6 md:w-5 md:h-5" />
                  <span className="text-xs md:text-sm md:font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}