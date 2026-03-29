import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, BarChart, Users, Filter } from 'lucide-react';

const Programs: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const programs = [
    {
      id: 1,
      title: "Calisthenics Foundation",
      category: "strength",
      duration: "6 weeks",
      intensity: "Beginner",
      participants: "2.5k+",
      description: "Perfect for those starting their calisthenics journey. Master basic bodyweight movements.",
      image: "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=600",
      features: ["Push-up progressions", "Pull-up training", "Core strengthening", "Flexibility work"]
    },
    {
      id: 2,
      title: "Street Workout Master",
      category: "strength",
      duration: "12 weeks",
      intensity: "Intermediate",
      participants: "1.8k+",
      description: "Master street workout skills like muscle-ups, handstands, and human flag.",
      image: "https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=600",
      features: ["Muscle-up training", "Handstand progressions", "Static holds", "Flow combinations"]
    },
    {
      id: 3,
      title: "Flexibility Flow",
      category: "flexibility",
      duration: "6 weeks",
      intensity: "Beginner",
      participants: "3.2k+",
      description: "Improve mobility and flexibility for better movement quality.",
      image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600",
      features: ["Daily stretching", "Mobility work", "Injury prevention"]
    },
    {
      id: 4,
      title: "Endurance Elite",
      category: "endurance",
      duration: "10 weeks",
      intensity: "Intermediate",
      participants: "1.5k+",
      description: "Build incredible cardiovascular endurance through bodyweight circuits.",
      image: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=600",
      features: ["HIIT workouts", "Endurance building", "Fat burning"]
    },
    {
      id: 5,
      title: "Elite Performance",
      category: "strength",
      duration: "12 weeks",
      intensity: "Advanced",
      participants: "800+",
      description: "Master advanced skills like human flag, muscle-ups, and handstand push-ups.",
      image: "https://images.pexels.com/photos/1552103/pexels-photo-1552103.jpeg?auto=compress&cs=tinysrgb&w=600",
      features: ["Advanced skills", "Competition prep", "Elite coaching"]
    },
    {
      id: 6,
      title: "Core Domination",
      category: "strength",
      duration: "6 weeks",
      intensity: "Intermediate",
      participants: "2.1k+",
      description: "Develop an unbreakable core with specialized training protocols.",
      image: "https://images.pexels.com/photos/1552249/pexels-photo-1552249.jpeg?auto=compress&cs=tinysrgb&w=600",
      features: ["Core specialization", "Functional strength", "Injury prevention"]
    }
  ];

  const categories = [
    { key: 'all', label: 'All Programs', count: programs.length },
    { key: 'strength', label: 'Strength', count: programs.filter(p => p.category === 'strength').length },
    { key: 'flexibility', label: 'Flexibility', count: programs.filter(p => p.category === 'flexibility').length },
    { key: 'endurance', label: 'Endurance', count: programs.filter(p => p.category === 'endurance').length }
  ];

  const filteredPrograms = activeFilter === 'all' 
    ? programs 
    : programs.filter(program => program.category === activeFilter);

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
              Training <span className="text-gradient">Programs</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Transform your body and mind with our scientifically-designed calisthenics programs. 
              From beginner-friendly foundations to elite performance training.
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

      {/* Programs Grid */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPrograms.map((program, index) => (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="program-card card-hover"
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={program.image} 
                    alt={program.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <span className={`intensity-tag intensity-${program.intensity.toLowerCase()}`}>
                      {program.intensity}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{program.title}</h3>
                  <p className="text-gray-400 mb-4">{program.description}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {program.duration}
                    </div>
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      {program.participants}
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-gray-300 mb-2">Features:</h4>
                    <ul className="text-sm text-gray-400 space-y-1">
                      {program.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center">
                          <div className="w-1 h-1 bg-red-500 rounded-full mr-2"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Link to={`/program/${program.id}`}>
                    <button className="btn-primary w-full">
                      View Details
                    </button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-secondary">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold mb-6">
            Not Sure Where to Start?
          </h2>
          <p className="text-xl mb-8 text-gray-200">
            Take our fitness assessment and get personalized program recommendations
          </p>
          <button className="btn-primary text-lg px-8 py-4">
            Take Assessment
          </button>
        </div>
      </section>
    </div>
  );
};

export default Programs;