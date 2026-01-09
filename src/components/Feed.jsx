import { useContext, useMemo } from 'react';
import { AppContext } from '../context/AppContext.jsx';
import FilterBar from './FilterBar.jsx';
import FeedToggle from './FeedToggle.jsx';
import FeedCard from './FeedCard.jsx';
import EmptyState from './EmptyState.jsx';
import { motion } from 'framer-motion';

export default function Feed() {
  const { getFilteredPosts } = useContext(AppContext);
  const filteredPosts = useMemo(() => getFilteredPosts(), [getFilteredPosts]);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <div className="px-4">
      <FeedToggle />
      <FilterBar />

      {filteredPosts.length === 0 ? (
        <EmptyState />
      ) : (
        <motion.div variants={container} initial="hidden" animate="show">
          {filteredPosts.map((post) => (
            <FeedCard key={post.id} post={post} />
          ))}
        </motion.div>
      )}
    </div>
  );
}
