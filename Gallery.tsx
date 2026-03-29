import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Play, Filter } from 'lucide-react';

const Gallery: React.FC = () => {
  const [selectedMedia, setSelectedMedia] = useState<any>(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const media = [
    {
      id: 1,
      type: 'image',
      category: 'training',
      title: 'Advanced Handstand Training',
      src: 'https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=600',
      thumbnail: 'https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 2,
      type: 'image',
      category: 'community',
      title: 'Group Training Session',
      src: 'https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=600',
      thumbnail: 'https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 3,
      type: 'video',
      category: 'training',
      title: 'Muscle-Up Progression',
      src: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=600',
      thumbnail: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 4,
      type: 'image',
      category: 'events',
      title: 'Annual YourBrand Championship',
      src: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600',
      thumbnail: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 5,
      type: 'image',
      category: 'training',
      title: 'Pistol Squat Mastery',
      src: 'https://images.pexels.com/photos/1552103/pexels-photo-1552103.jpeg?auto=compress&cs=tinysrgb&w=600',
      thumbnail: 'https://images.pexels.com/photos/1552103/pexels-photo-1552103.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 6,
      type: 'image',
      category: 'community',
      title: 'Outdoor Training Meetup',
      src: 'https://images.pexels.com/photos/1552249/pexels-photo-1552249.jpeg?auto=compress&cs=tinysrgb&w=600',
      thumbnail: 'https://images.pexels.com/photos/1552249/pexels-photo-1552249.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 7,
      type: 'video',
      category: 'events',
      title: 'Workshop Highlights',
      src: 'https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=600',
      thumbnail: 'https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 8,
      type: 'image',
      category: 'training',
      title: 'Human Flag Training',
      src: 'https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=600',
      thumbnail: 'https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 9,
      type: 'image',
      category: 'community',
      title: 'Success Celebration',
      src: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600',
      thumbnail: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 10,
      type: 'video',
      category: 'training',
      title: 'Planche Progression',
      src: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=600',
      thumbnail: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 11,
      type: 'image',
      category: 'events',
      title: 'International Competition',
      src: 'https://images.pexels.com/photos/1552103/pexels-photo-1552103.jpeg?auto=compress&cs=tinysrgb&w=600',
      thumbnail: 'https://images.pexels.com/photos/1552103/pexels-photo-1552103.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 12,
      type: 'image',
      category: 'community',
      title: 'Team Building Session',
      src: 'https://images.pexels.com/photos/1552249/pexels-photo-1552249.jpeg?auto=compress&cs=tinysrgb&w=600',
      thumbnail: 'https://images.pexels.com/photos/1552249/pexels-photo-1552249.jpeg?auto=compress&cs=tinysrgb&w=300'
    }
  ];

  const categories = [
    { key: 'all', label: 'All Media', count: media.length },
    { key: 'training', label: 'Training', count: media.filter(m => m.category === 'training').length },
    { key: 'community', label: 'Community', count: media.filter(m => m.category === 'community').length },
    { key: 'events', label: 'Events', count: media.filter(m => m.category === 'events').length }
  ];

  const filteredMedia = activeFilter === 'all' 
    ? media 
    : media.filter(item => item.category === activeFilter);

  const openLightbox = (item: any) => {
    setSelectedMedia(item);
  };

  const closeLightbox = () => {
    setSelectedMedia(null);
  };

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-black via-gray-900 to-red-900">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-black mb-6">
              Our <span className="text-gradient">Gallery</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Experience the energy, dedication, and achievements of our incredible calisthenics community. 
              From training sessions to competitions, witness the journey of transformation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
            <Filter className="w-5 h-5 text-red-500" />
            <span className="text-gray-400">Filter by category:</span>
            {categories.map((category) => (
              <button
                key={category.key}
                onClick={() => setActiveFilter(category.key)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  activeFilter === category.key
                    ? 'bg-red-500 text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {category.label} ({category.count})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMedia.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="gallery-item"
                onClick={() => openLightbox(item)}
              >
                <img 
                  src={item.thumbnail} 
                  alt={item.title}
                  className="w-full h-64 object-cover"
                />
                <div className="gallery-overlay">
                  {item.type === 'video' && (
                    <div className="text-center">
                      <Play className="w-12 h-12 text-white mb-2" />
                      <p className="text-white font-medium">Play Video</p>
                    </div>
                  )}
                  {item.type === 'image' && (
                    <div className="text-center">
                      <p className="text-white font-medium">View Image</p>
                    </div>
                  )}
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <h3 className="text-white font-medium">{item.title}</h3>
                  <p className="text-gray-300 text-sm capitalize">{item.category}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedMedia && (
        <div className="lightbox-overlay" onClick={closeLightbox}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button 
              onClick={closeLightbox}
              className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors z-10"
            >
              <X className="w-6 h-6" />
            </button>
            
            {selectedMedia.type === 'image' ? (
              <img 
                src={selectedMedia.src} 
                alt={selectedMedia.title}
                className="max-w-full max-h-full object-contain"
              />
            ) : (
              <div className="relative bg-gray-900 rounded-lg overflow-hidden">
                <img 
                  src={selectedMedia.src} 
                  alt={selectedMedia.title}
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <button className="bg-red-500 hover:bg-red-600 text-white rounded-full p-4 transition-colors">
                    <Play className="w-8 h-8" />
                  </button>
                </div>
              </div>
            )}
            
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
              <h3 className="text-white text-xl font-semibold mb-2">{selectedMedia.title}</h3>
              <p className="text-gray-300 capitalize">{selectedMedia.category}</p>
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="py-20 gradient-secondary">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold mb-6">
            Want to Be Featured?
          </h2>
          <p className="text-xl mb-8 text-gray-200">
            Join our community and share your calisthenics journey with fellow athletes
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary text-lg px-8 py-4">
              Join Community
            </button>
            <button className="btn-secondary text-lg px-8 py-4">
              Submit Media
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;