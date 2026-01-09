import { useContext, memo } from 'react';
import { AppContext } from '../context/AppContext.jsx';
import { UserContext } from '../context/UserContext.jsx';
import { useCountdown } from '../hooks/useCountdown.js';
import { useDistance } from '../hooks/useDistance.js';
import { formatTime } from '../utils/time.js';
import { openWhatsApp, generateWhatsAppMessage } from '../utils/whatsapp.js';
import { Clock, MapPin, Award, Users, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const FeedCard = ({ post }) => {
  const { userLocation, feedToggle } = useContext(AppContext);
  const { user } = useContext(UserContext);
  const { formatted } = useCountdown(post.gameTime);
  const distance = useDistance(
    userLocation?.lat,
    userLocation?.lng,
    post.lat,
    post.lng
  );

  const isTeam = feedToggle === 'captain';
  const accentColor = isTeam ? 'emerald' : 'sky';

  const handleConnect = () => {
    const message = generateWhatsAppMessage(post.name, post.sport, post.role);
    openWhatsApp('', message);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className={`bg-slate-800 border border-slate-700 rounded-xl p-4 mb-4 hover:border-${accentColor}-500 transition-colors`}
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="font-bold text-slate-100 text-lg">{post.sport}</h3>
          <p className="text-slate-400 text-sm">Posted by {post.name}</p>
        </div>
        <span className={`px-2 py-1 rounded text-xs font-bold text-slate-900 bg-${accentColor}-500`}>
          {post.skillLevel}
        </span>
      </div>

      {post.description && (
        <p className="text-slate-300 text-sm mb-3 line-clamp-2">
          {post.description}
        </p>
      )}

      <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
        <div className="flex items-center gap-2 text-slate-300">
          <MapPin size={16} className={`text-${accentColor}-500`} />
          <span>{distance} km away</span>
        </div>
        <div className="flex items-center gap-2 text-slate-300">
          <Clock size={16} className={`text-${accentColor}-500`} />
          <span>{formatTime(post.gameTime)}</span>
        </div>

        {isTeam ? (
          <>
            <div className="flex items-center gap-2 text-slate-300">
              <Users size={16} className={`text-${accentColor}-500`} />
              <span>{post.slotsAvailable} slots</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <Award size={16} className={`text-${accentColor}-500`} />
              <span>₹{post.costShare || 0}</span>
            </div>
          </>
        ) : (
          <div className="col-span-2 flex items-center gap-2 text-slate-300">
            <Clock size={16} className={`text-${accentColor}-500`} />
            <span className={`text-${accentColor}-400 font-bold`}>{formatted} left</span>
          </div>
        )}
      </div>

      {isTeam && (
        <div className="text-xs text-slate-400 mb-3">
          Ground: <span className="text-slate-200">{post.groundName}</span>
        </div>
      )}

      <motion.button
        onClick={handleConnect}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={`w-full py-2 rounded-lg font-bold flex items-center justify-center gap-2 bg-${accentColor}-500 hover:bg-${accentColor}-600 text-slate-900 transition-colors`}
      >
        <MessageCircle size={16} />
        Connect
      </motion.button>
    </motion.div>
  );
};

export default memo(FeedCard);
