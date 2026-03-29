import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, BarChart, Users, Play, CheckCircle, Star, ArrowLeft } from 'lucide-react';

const ProgramDetails: React.FC = () => {
  const { id } = useParams();

  // Mock data - in a real app, this would come from an API
  const program = {
    id: 1,
    title: "Calisthenics Foundation",
    category: "strength",
    duration: "6 weeks",
    intensity: "Beginner",
    participants: "2.5k+",
    rating: 4.8,
    reviews: 324,
    price: "$69",
    description: "Perfect for those starting their calisthenics journey. This comprehensive program builds the fundamental movement patterns and strength base needed for advanced street workout skills.",
    image: "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=800",
    instructor: {
      name: "Alex Rodriguez",
      image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=200",
      bio: "Head Coach with 12+ years of calisthenics and street workout expertise"
    },
    features: [
      "6 weeks of progressive training",
      "Video demonstrations for every exercise",
      "Personal progress tracking",
      "APJ Cali Runners community access",
      "Nutrition guidance included",
      "Mobile app access",
      "Live coaching sessions"
    ],
    curriculum: [
      {
        week: 1,
        title: "Movement Foundations",
        focus: "Basic bodyweight movements and form",
        exercises: ["Push-ups", "Squats", "Planks", "Pull-ups (assisted)"]
      },
      {
        week: 2,
        title: "Strength Building",
        focus: "Increasing volume and intensity",
        exercises: ["Diamond push-ups", "Pistol squats (assisted)", "Pike push-ups", "Chin-ups"]
      },
      {
        week: 3,
        title: "Skill Development",
        focus: "Introduction to advanced movements",
        exercises: ["Handstand progression", "L-sits", "Archer push-ups", "Muscle-up prep"]
      },
      {
        week: 4,
        title: "Performance Testing",
        focus: "Measuring progress and setting goals",
        exercises: ["Max push-ups", "Handstand hold", "Pull-up test", "Plank duration"]
      }
    ],
    testimonials: [
      {
        name: "Sarah Johnson",
        rating: 5,
        text: "This program completely transformed my approach to fitness. The progressions are perfect!",
        image: "https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=100"
      },
      {
        name: "Mike Chen",
        rating: 5,
        text: "Clear instructions and great community support. Highly recommended for beginners.",
        image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=100"
      }
    ]
  };

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <Link to="/programs" className="inline-flex items-center text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Programs
        </Link>
      </div>

      {/* Hero Section */}
      <section className="relative py-12 bg-gradient-to-br from-black via-gray-900 to-red-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="mb-4">
                <span className={`intensity-tag intensity-${program.intensity.toLowerCase()}`}>
                  {program.intensity}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black mb-4">{program.title}</h1>
              <p className="text-xl text-gray-300 mb-6">{program.description}</p>
              
              <div className="flex items-center space-x-6 mb-6">
                <div className="flex items-center">
                  <Clock className="w-5 h-5 text-red-500 mr-2" />
                  <span>{program.duration}</span>
                </div>
                <div className="flex items-center">
                  <Users className="w-5 h-5 text-red-500 mr-2" />
                  <span>{program.participants}</span>
                </div>
                <div className="flex items-center">
                  <Star className="w-5 h-5 text-yellow-500 mr-2" />
                  <span>{program.rating} ({program.reviews} reviews)</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <button className="btn-primary text-lg px-8 py-4">
                  Join Program - {program.price}
                </button>
                <button className="btn-secondary text-lg px-8 py-4 flex items-center">
                  <Play className="w-5 h-5 mr-2" />
                  Preview
                </button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <img 
                src={program.image} 
                alt={program.title}
                className="rounded-lg shadow-2xl"
              />
              <div className="absolute inset-0 bg-black/30 rounded-lg flex items-center justify-center">
                <button className="bg-red-500 hover:bg-red-600 text-white rounded-full p-4 transition-colors">
                  <Play className="w-8 h-8" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Program Features */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold mb-6">What You'll Get</h2>
              <div className="space-y-4">
                {program.features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-center"
                  >
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-300">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold mb-6">Your Instructor</h2>
              <div className="flex items-center mb-4">
                <img 
                  src={program.instructor.image} 
                  alt={program.instructor.name}
                  className="w-16 h-16 rounded-full mr-4"
                />
                <div>
                  <h3 className="text-xl font-semibold">{program.instructor.name}</h3>
                  <p className="text-gray-400">{program.instructor.bio}</p>
                </div>
              </div>
              <p className="text-gray-300">
                Alex has trained thousands of students and is passionate about helping beginners 
                build a strong foundation in calisthenics. His teaching style focuses on proper 
                form, progressive overload, and sustainable long-term development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Program Curriculum</h2>
            <p className="text-gray-400">Week-by-week breakdown of your training journey</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {program.curriculum.map((week, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6"
              >
                <div className="flex items-center mb-4">
                  <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white font-bold text-sm mr-3">
                    {week.week}
                  </div>
                  <h3 className="text-xl font-semibold">{week.title}</h3>
                </div>
                <p className="text-gray-400 mb-4">{week.focus}</p>
                <div className="space-y-2">
                  {week.exercises.map((exercise, exerciseIndex) => (
                    <div key={exerciseIndex} className="flex items-center">
                      <div className="w-1 h-1 bg-red-500 rounded-full mr-2"></div>
                      <span className="text-sm text-gray-300">{exercise}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">What Students Say</h2>
            <p className="text-gray-400">Real reviews from program participants</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {program.testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="testimonial-card"
              >
                <div className="flex items-center mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <div className="flex items-center">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-300 italic">"{testimonial.text}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-secondary">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Start Your Transformation?
          </h2>
          <p className="text-xl mb-8 text-gray-200">
            Join thousands of students who have already transformed their lives
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary text-lg px-8 py-4">
              Enroll Now - {program.price}
            </button>
            <button className="btn-secondary text-lg px-8 py-4">
              Ask Questions
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProgramDetails;