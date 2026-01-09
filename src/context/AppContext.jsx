import { createContext, useState, useEffect } from 'react';
import mockPosts from '../data/mockPosts.js';
import mockTournaments from '../data/mockTournaments.js';
import { getGeolocation } from '../utils/location.js';
import { isPostExpired } from '../utils/time.js';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [currentView, setCurrentView] = useState('feed');
  const [posts, setPosts] = useState(mockPosts);
  const [tournaments, setTournaments] = useState(mockTournaments);
  const [userLocation, setUserLocation] = useState(null);
  const [selectedSport, setSelectedSport] = useState('all');
  const [feedToggle, setFeedToggle] = useState('solo');
  const [showPostModal, setShowPostModal] = useState(false);
  const [locationPermission, setLocationPermission] = useState('granted');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initializeLocation = async () => {
      try {
        const location = await getGeolocation();
        setUserLocation(location);
        setLocationPermission('granted');
      } catch (error) {
        setLocationPermission('denied');
        setUserLocation({
          lat: 22.3072,
          lng: 73.1812,
          city: 'Vadodara',
          district: 'Vadodara',
        });
      }
      setIsLoading(false);
    };

    initializeLocation();
  }, []);

  useEffect(() => {
    const expireCheckInterval = setInterval(() => {
      setPosts((currentPosts) =>
        currentPosts.filter((post) => !isPostExpired(post.gameTime))
      );
    }, 1000);

    return () => clearInterval(expireCheckInterval);
  }, []);

  const addPost = (newPost) => {
    const post = {
      ...newPost,
      id: String(Date.now()),
      createdAt: new Date().toISOString(),
    };
    setPosts([post, ...posts]);
  };

  const deletePost = (postId) => {
    setPosts(posts.filter((post) => post.id !== postId));
  };

  const getFilteredPosts = () => {
    let filtered = posts;

    if (selectedSport !== 'all') {
      filtered = filtered.filter(
        (post) => post.sport.toLowerCase() === selectedSport.toLowerCase()
      );
    }

    filtered = filtered.filter((post) => post.role === feedToggle);

    return filtered;
  };

  return (
    <AppContext.Provider
      value={{
        currentView,
        setCurrentView,
        posts,
        setPosts,
        addPost,
        deletePost,
        tournaments,
        userLocation,
        selectedSport,
        setSelectedSport,
        feedToggle,
        setFeedToggle,
        showPostModal,
        setShowPostModal,
        locationPermission,
        getFilteredPosts,
        isLoading,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
