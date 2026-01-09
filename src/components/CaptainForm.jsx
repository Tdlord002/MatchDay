import { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext.jsx';
import { UserContext } from '../context/UserContext.jsx';
import { SPORTS, SKILL_LEVELS } from '../data/sports.js';
import { motion } from 'framer-motion';

export default function CaptainForm({ onBack }) {
  const { addPost, setShowPostModal, userLocation } = useContext(AppContext);
  const { user } = useContext(UserContext);
  const [formData, setFormData] = useState({
    sport: '',
    groundName: '',
    slotsAvailable: '',
    costShare: '',
    startTime: '',
    skillLevel: 'Intermediate',
    description: '',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.sport) newErrors.sport = 'Sport is required';
    if (!formData.groundName) newErrors.groundName = 'Ground name is required';
    if (!formData.slotsAvailable || formData.slotsAvailable < 1)
      newErrors.slotsAvailable = 'Valid slots required';
    if (!formData.startTime) newErrors.startTime = 'Start time is required';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length === 0) {
      const gameTime = new Date(formData.startTime).toISOString();
      const newPost = {
        role: 'captain',
        name: user.fullName,
        sport: formData.sport,
        skillLevel: formData.skillLevel,
        groundName: formData.groundName,
        slotsAvailable: parseInt(formData.slotsAvailable),
        costShare: parseInt(formData.costShare) || 0,
        description: formData.description,
        lat: userLocation?.lat || 22.3072,
        lng: userLocation?.lng || 73.1812,
        gameTime,
      };
      addPost(newPost);
      setShowPostModal(false);
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Sport *
        </label>
        <select
          name="sport"
          value={formData.sport}
          onChange={handleChange}
          className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
        >
          <option value="">Select sport</option>
          {SPORTS.filter((s) => s.id !== 'all').map((sport) => (
            <option key={sport.id} value={sport.name}>
              {sport.name}
            </option>
          ))}
        </select>
        {errors.sport && <p className="text-red-500 text-xs mt-1">{errors.sport}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Ground Name *
        </label>
        <input
          type="text"
          name="groundName"
          value={formData.groundName}
          onChange={handleChange}
          placeholder="E.g., Sports Complex Vadodara"
          className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
        />
        {errors.groundName && (
          <p className="text-red-500 text-xs mt-1">{errors.groundName}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Slots Available *
          </label>
          <input
            type="number"
            name="slotsAvailable"
            value={formData.slotsAvailable}
            onChange={handleChange}
            min="1"
            className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
          />
          {errors.slotsAvailable && (
            <p className="text-red-500 text-xs mt-1">{errors.slotsAvailable}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Cost Share (₹)
          </label>
          <input
            type="number"
            name="costShare"
            value={formData.costShare}
            onChange={handleChange}
            min="0"
            placeholder="Optional"
            className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Start Time *
        </label>
        <input
          type="datetime-local"
          name="startTime"
          value={formData.startTime}
          onChange={handleChange}
          className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
        />
        {errors.startTime && (
          <p className="text-red-500 text-xs mt-1">{errors.startTime}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Description
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Add details about your game..."
          rows="3"
          className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 resize-none"
        />
      </div>

      <div className="flex gap-3 pt-4">
        <motion.button
          type="button"
          onClick={onBack}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex-1 bg-slate-700 hover:bg-slate-600 text-slate-100 font-bold py-2 rounded-lg"
        >
          Back
        </motion.button>
        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-slate-900 font-bold py-2 rounded-lg"
        >
          Post
        </motion.button>
      </div>
    </form>
  );
}
