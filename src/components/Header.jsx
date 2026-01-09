import { useContext } from 'react';
import { AppContext } from '../context/AppContext.jsx';
import { MapPin, AlertCircle } from 'lucide-react';

export default function Header() {
  const { userLocation, locationPermission } = useContext(AppContext);

  return (
    <header className="sticky top-0 bg-slate-900 border-b border-slate-700 z-30">
      <div className="px-4 py-4 max-w-md mx-auto">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-2xl font-bold text-emerald-500">MatchDay</h1>
          <div className="text-right">
            {locationPermission === 'denied' && (
              <div className="flex items-center gap-1 text-xs text-yellow-500 mb-1">
                <AlertCircle size={14} />
                <span>Location access needed</span>
              </div>
            )}
          </div>
        </div>

        {userLocation && (
          <div className="flex items-center gap-2 text-sm text-slate-300">
            <MapPin size={16} className="text-sky-500" />
            <span>
              {userLocation.city || 'Vadodara'}, {userLocation.state || 'Gujarat'}
            </span>
          </div>
        )}
      </div>
    </header>
  );
}
