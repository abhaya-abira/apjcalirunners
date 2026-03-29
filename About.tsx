import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, Award, Heart, CheckCircle } from 'lucide-react';

const About: React.FC = () => {
  const team = [
    {
      name: "Alex Rodriguez",
      role: "Head Coach & Founder",
      image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400",
      bio: "10+ years of calisthenics expertise, former gymnast"
    },
    {
      name: "Sarah Chen",
      role: "Flexibility Specialist",
      image: "https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=400",
      bio: "Yoga instructor and movement coach"
    },
    {
      name: "Marcus Thompson",
      role: "Strength Coach",
      image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400",
      bio: "Powerlifting champion turned calisthenics expert"
    }
  ];

  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Excellence",
      description: "We strive for perfection in every movement and program"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Community",
      description: "Building a supportive network of dedicated athletes"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Achievement",
      description: "Celebrating every milestone in your fitness journey"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Passion",
      description: "Fueled by love for movement and human potential"
    }
  ];

  const milestones = [
    { year: "2020", event: "YourBrand founded with a vision to democratize calisthenics" },
    { year: "2021", event: "Reached 1,000 active members worldwide" },
    { year: "2022", event: "Launched online training platform" },
    { year: "2023", event: "Expanded to 10,000+ members across 50 countries" },
    { year: "2024", event: "Introduced AI-powered personalized training" }
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-black via-gray-900 to-red-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-6xl font-black mb-6">
                About <span className="text-gradient">APJ Cali Runners</span>
              </h1>
              <p className="text-xl text-gray-300 mb-8">
                We're more than a fitness platform – we're a movement dedicated to unlocking human potential through the art of calisthenics and street workout. APJ Cali Runners makes elite bodyweight training accessible to everyone, regardless of their starting point.
              </p>
              <div className="flex items-center space-x-4">
                <CheckCircle className="w-6 h-6 text-green-500" />
                <span className="text-lg">Trusted by 15,000+ calisthenics athletes worldwide</span>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <img 
                src="https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Team training"
                className="rounded-lg shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-black/50 backdrop-blur-sm border border-red-500/20 rounded-lg p-8"
            >
              <h2 className="text-3xl font-bold mb-6 text-red-500">Our Mission</h2>
              <p className="text-lg text-gray-300 leading-relaxed">
                To revolutionize fitness by making world-class calisthenics training accessible to everyone. We believe that with proper guidance, dedication, and community support, anyone can achieve extraordinary physical and mental transformation.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-black/50 backdrop-blur-sm border border-blue-500/20 rounded-lg p-8"
            >
              <h2 className="text-3xl font-bold mb-6 text-blue-500">Our Vision</h2>
              <p className="text-lg text-gray-300 leading-relaxed">
                To create a global community of empowered individuals who have discovered their true potential through bodyweight mastery. We envision a world where fitness is not just about physical strength, but about mental resilience and personal growth.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-400">The principles that guide everything we do</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-6 rounded-lg bg-gray-900/50 backdrop-blur-sm border border-gray-700"
              >
                <div className="text-red-500 mb-4 flex justify-center">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-gray-400">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-400">World-class coaches dedicated to your success</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-black/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6 text-center card-hover"
              >
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                <p className="text-red-500 mb-3">{member.role}</p>
                <p className="text-gray-400">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-black">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Journey</h2>
            <p className="text-xl text-gray-400">Key milestones in our growth story</p>
          </div>
          
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-red-500"></div>
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative flex items-center mb-8"
              >
                <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white font-bold text-sm mr-6">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-lg p-4">
                    <h3 className="text-xl font-semibold text-red-500 mb-2">{milestone.year}</h3>
                    <p className="text-gray-300">{milestone.event}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;