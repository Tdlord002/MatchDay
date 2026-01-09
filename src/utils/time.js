export const getTimeRemaining = (gameTime) => {
  const gameDate = new Date(gameTime);
  const expiryTime = new Date(gameDate.getTime() + 60 * 60 * 1000);
  const now = new Date();
  const diff = expiryTime - now;

  if (diff <= 0) {
    return { expired: true, formatted: 'Expired' };
  }

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  if (hours > 0) {
    return {
      expired: false,
      formatted: `${hours}h ${minutes}m`,
      total: diff,
    };
  } else if (minutes > 0) {
    return {
      expired: false,
      formatted: `${minutes}m ${seconds}s`,
      total: diff,
    };
  } else {
    return {
      expired: false,
      formatted: `${seconds}s`,
      total: diff,
    };
  }
};

export const formatDate = (date) => {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const formatTime = (date) => {
  const d = new Date(date);
  return d.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

export const isPostExpired = (gameTime) => {
  const gameDate = new Date(gameTime);
  const expiryTime = new Date(gameDate.getTime() + 60 * 60 * 1000);
  return expiryTime <= new Date();
};
