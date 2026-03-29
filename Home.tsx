import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Play, Users, Trophy, Star, ArrowRight, Target, Zap, Heart, 
  Activity, Flame, Award, TrendingUp, Clock, BarChart3,
  Dumbbell, Zap as Lightning, Shield, Compass
} from 'lucide-react';

const Home: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Master Calisthenics",
      subtitle: "APJ Cali Runners Elite Training",
      description: "Transform your body with advanced bodyweight mastery and street workout techniques"
    },
    {
      title: "Street Workout Elite",
      subtitle: "Advanced Movement Patterns",
      description: "Push your limits with progressive calisthenics and functional strength training"
    },
    {
      title: "Unlock Your Potential",
      subtitle: "Strength Through Movement",
      description: "Build functional strength, flexibility, and mental resilience that lasts a lifetime"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const features = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Targeted Training",
      description: "Specific progressions for every skill level and body type"
    },
    {
      icon: <Lightning className="w-8 h-8" />,
      title: "High Intensity",
      description: "Maximize results with efficient, science-based workouts"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Community Support",
      description: "Train alongside motivated athletes in our global community"
    }
  ];

  const stats = [
    { number: "15K+", label: "Athletes Trained" },
    { number: "75+", label: "Expert Coaches" },
    { number: "500+", label: "Live Sessions" },
    { number: "98%", label: "Success Rate" }
  ];

  const calisthenicsInfo = [
    {
      title: "What is Calisthenics?",
      description: "Calisthenics is a form of strength training consisting of a variety of movements that exercise large muscle groups using only body weight. The word comes from the ancient Greek words 'kalos' (beauty) and 'sthenos' (strength).",
      benefits: [
        "Builds functional strength and mobility",
        "Improves body awareness and coordination",
        "Requires minimal equipment",
        "Develops mental discipline and focus",
        "Creates lean, athletic physique"
      ]
    }
  ];

  const workoutTools = [
    {
      name: "Pull-Up Bars",
      description: "Essential for upper body development and advanced skills like muscle-ups",
      icon: <BarChart3 className="w-12 h-12" />,
      skills: ["Pull-ups", "Chin-ups", "Muscle-ups", "L-sits"],
      difficulty: "Beginner to Advanced"
    },
    {
      name: "Parallel Bars",
      description: "Perfect for dips, L-sits, and advanced static holds",
      icon: <Activity className="w-12 h-12" />,
      skills: ["Dips", "L-sits", "Handstand push-ups", "Support holds"],
      difficulty: "Intermediate to Advanced"
    },
    {
      name: "Gymnastic Rings",
      description: "Ultimate tool for building strength, stability, and control",
      icon: <Trophy className="w-12 h-12" />,
      skills: ["Ring dips", "Ring muscle-ups", "Iron cross", "Planche"],
      difficulty: "Advanced to Elite"
    },
    {
      name: "Wall Bars",
      description: "Versatile equipment for stretching, strength, and skill development",
      icon: <Shield className="w-12 h-12" />,
      skills: ["Human flag", "Stretching", "Leg raises", "Back lever"],
      difficulty: "Beginner to Advanced"
    }
  ];

  const skillProgressions = [
    {
      skill: "Push-Up Progressions",
      levels: ["Wall Push-ups", "Incline Push-ups", "Standard Push-ups", "Diamond Push-ups", "One-arm Push-ups"],
      timeframe: "2-6 months"
    },
    {
      skill: "Pull-Up Progressions",
      levels: ["Dead Hang", "Negative Pull-ups", "Assisted Pull-ups", "Full Pull-ups", "Weighted Pull-ups"],
      timeframe: "3-8 months"
    },
    {
      skill: "Handstand Progressions",
      levels: ["Wall Handstand", "Chest-to-wall", "Hollow Body", "Kick-up Practice", "Freestanding Handstand"],
      timeframe: "6-18 months"
    },
    {
      skill: "Muscle-Up Progressions",
      levels: ["High Pull-ups", "Transition Practice", "Assisted Muscle-up", "Strict Muscle-up", "Ring Muscle-up"],
      timeframe: "8-24 months"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="hero-overlay"></div>
        
        {/* 3D Floating Elements */}
        <div className="hero-3d-element top-20 left-10">
          <Dumbbell className="w-16 h-16 text-orange-500" />
        </div>
        <div className="hero-3d-element top-40 right-20">
          <Activity className="w-12 h-12 text-yellow-500" />
        </div>
        <div className="hero-3d-element bottom-40 left-20">
          <Flame className="w-14 h-14 text-red-500" />
        </div>
        
        {/* Background Video/Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.pexels.com/photos/2261477/pexels-photo-2261477.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080"
            alt="Calisthenics Training"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-10 text-center max-w-5xl mx-auto px-4">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.8 }}
            className="hero-content"
          >
            <h1 className="text-6xl md:text-8xl font-black mb-6">
              {slides[currentSlide].title}
            </h1>
            <h2 className="text-2xl md:text-4xl font-light mb-4 text-gradient">
              {slides[currentSlide].subtitle}
            </h2>
            <p className="text-xl md:text-2xl mb-8 text-gray-300">
              {slides[currentSlide].description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/programs">
                <button className="btn-primary text-lg px-8 py-4">
                  Start Training <ArrowRight className="w-5 h-5 ml-2 inline" />
                </button>
              </Link>
              <button className="btn-secondary text-lg px-8 py-4 flex items-center justify-center">
                <Play className="w-5 h-5 mr-2" />
                Watch Demo
              </button>
            </div>
          </motion.div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide ? 'bg-orange-500' : 'bg-white/30'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Calisthenics Information Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6">The Art of <span className="text-gradient">Calisthenics</span></h2>
            <p className="text-xl text-gray-400 max-w-4xl mx-auto">
              Discover the ancient art of bodyweight training that builds not just physical strength, 
              but mental resilience and artistic movement expression.
            </p>
          </div>
          
          {calisthenicsInfo.map((info, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="calisthenics-info"
            >
              <h3 className="text-3xl font-bold mb-6 text-orange-500">{info.title}</h3>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">{info.description}</p>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {info.benefits.map((benefit, benefitIndex) => (
                  <motion.div
                    key={benefitIndex}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: benefitIndex * 0.1 }}
                    className="flex items-center space-x-3 p-4 bg-black/30 rounded-lg"
                  >
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <span className="text-gray-300">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3D Workout Tools Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6">Essential <span className="text-gradient">Training Tools</span></h2>
            <p className="text-xl text-gray-400">Master these tools to unlock your full calisthenics potential</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {workoutTools.map((tool, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="workout-tool floating-3d"
              >
                <div className="text-orange-500 mb-6 flex justify-center">
                  <div className="rotate-3d">
                    {tool.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3 text-center">{tool.name}</h3>
                <p className="text-gray-400 mb-4 text-center">{tool.description}</p>
                
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-orange-500 mb-2">Key Skills:</h4>
                  <div className="flex flex-wrap gap-2">
                    {tool.skills.map((skill, skillIndex) => (
                      <span 
                        key={skillIndex}
                        className="text-xs bg-orange-500/20 text-orange-300 px-2 py-1 rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="text-center">
                  <span className="text-sm text-gray-500">Difficulty: </span>
                  <span className="text-sm font-semibold text-yellow-400">{tool.difficulty}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skill Progressions Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6">Skill <span className="text-gradient">Progressions</span></h2>
            <p className="text-xl text-gray-400">Master fundamental movements with our proven progression system</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {skillProgressions.map((progression, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="skill-progression"
              >
                <h3 className="text-2xl font-bold mb-4 text-orange-500">{progression.skill}</h3>
                <div className="space-y-3 mb-4">
                  {progression.levels.map((level, levelIndex) => (
                    <div key={levelIndex} className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                        {levelIndex + 1}
                      </div>
                      <span className="text-gray-300">{level}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Clock className="w-4 h-4 text-yellow-500" />
                  <span className="text-gray-400">Typical timeframe: </span>
                  <span className="text-yellow-400 font-semibold">{progression.timeframe}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose <span className="text-gradient">APJ Cali Runners</span>?</h2>
            <p className="text-xl text-gray-400">The ultimate calisthenics and street workout experience</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="text-center p-8 rounded-lg bg-black/50 backdrop-blur-sm border border-orange-500/20 card-hover"
              >
                <div className="text-orange-500 mb-4 flex justify-center pulse-3d">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 gradient-primary">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-6xl font-black text-white mb-2 workout-animation">
                  {stat.number}
                </div>
                <div className="text-sm md:text-lg text-gray-300 uppercase tracking-wide">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Featured <span className="text-gradient">Programs</span></h2>
            <p className="text-xl text-gray-400">Start your transformation journey today</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Calisthenics Foundation",
                duration: "6 weeks",
                intensity: "Beginner",
                image: "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=600",
                skills: ["Push-ups", "Pull-ups", "Squats", "Planks"]
              },
              {
                title: "Street Workout Master",
                duration: "12 weeks",
                intensity: "Intermediate",
                image: "https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=600",
                skills: ["Muscle-ups", "Handstands", "L-sits", "Human Flag"]
              },
              {
                title: "Elite Performance",
                duration: "16 weeks",
                intensity: "Advanced",
                image: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=600",
                skills: ["Planche", "Front Lever", "Iron Cross", "One-arm Pull-up"]
              }
            ].map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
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
                  <p className="text-gray-400 mb-4">Duration: {program.duration}</p>
                  
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-orange-500 mb-2">Key Skills:</h4>
                    <div className="flex flex-wrap gap-2">
                      {program.skills.map((skill, skillIndex) => (
                        <span 
                          key={skillIndex}
                          className="text-xs bg-orange-500/20 text-orange-300 px-2 py-1 rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <Link to="/programs">
                    <button className="btn-primary w-full">
                      Learn More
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
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Life?
          </h2>
          <p className="text-xl mb-8 text-gray-200">
            Join thousands of athletes who have unlocked their potential through calisthenics and street workout
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/programs">
              <button className="btn-primary text-lg px-8 py-4">
                Browse Programs
              </button>
            </Link>
            <Link to="/contact">
              <button className="btn-secondary text-lg px-8 py-4">
                Get Started
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;