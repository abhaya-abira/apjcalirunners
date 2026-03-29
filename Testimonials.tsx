import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Sarah Johnson",
      age: 28,
      location: "New York, USA",
      program: "Foundation Builder",
      rating: 5,
      image: "https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=400",
      before: "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=300",
      after: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=300",
      quote: "YourBrand completely transformed my relationship with fitness. I went from struggling with basic push-ups to confidently performing advanced movements. The community support was incredible!",
      results: "Lost 25 lbs, gained significant strength, learned handstand",
      duration: "4 months"
    },
    {
      name: "Mike Chen",
      age: 34,
      location: "Los Angeles, USA",
      program: "Strength Master",
      rating: 5,
      image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400",
      before: "https://images.pexels.com/photos/1552103/pexels-photo-1552103.jpeg?auto=compress&cs=tinysrgb&w=300",
      after: "https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=300",
      quote: "As a busy professional, I needed something efficient and effective. This program delivered beyond my expectations. I'm now stronger than I was in my twenties!",
      results: "Achieved muscle-up, increased pull-ups from 5 to 20",
      duration: "6 months"
    },
    {
      name: "Emma Williams",
      age: 22,
      location: "London, UK",
      program: "Flexibility Flow",
      rating: 5,
      image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400",
      before: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=300",
      after: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=300",
      quote: "The flexibility program improved not just my mobility but my overall quality of life. No more back pain and I feel so much more confident in my movements.",
      results: "Improved flexibility by 70%, eliminated back pain",
      duration: "3 months"
    },
    {
      name: "David Rodriguez",
      age: 29,
      location: "Toronto, Canada",
      program: "Elite Performance",
      rating: 5,
      image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400",
      before: "https://images.pexels.com/photos/1552249/pexels-photo-1552249.jpeg?auto=compress&cs=tinysrgb&w=300",
      after: "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=300",
      quote: "This program pushed me to limits I never thought possible. The coaching is world-class and the progressive system is perfectly designed for continuous improvement.",
      results: "Mastered human flag, front lever, planche",
      duration: "8 months"
    },
    {
      name: "Lisa Thompson",
      age: 26,
      location: "Sydney, Australia",
      program: "Foundation Builder",
      rating: 5,
      image: "https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=400",
      before: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=300",
      after: "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=300",
      quote: "Never thought I'd be able to do a pull-up, let alone multiple ones! The program's progression system made everything feel achievable. I'm now addicted to training!",
      results: "From 0 to 10 pull-ups, built lean muscle",
      duration: "5 months"
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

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
              Success <span className="text-gradient">Stories</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Real transformations from real people. See how our community members have 
              unlocked their potential through dedicated training and expert guidance.
            </p>
            <div className="flex items-center justify-center space-x-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-red-500">10,000+</div>
                <div className="text-sm text-gray-400">Lives Transformed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-red-500">4.9/5</div>
                <div className="text-sm text-gray-400">Average Rating</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-red-500">95%</div>
                <div className="text-sm text-gray-400">Success Rate</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Testimonial Carousel */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Featured Transformations</h2>
            <p className="text-xl text-gray-400">Incredible journeys of strength and determination</p>
          </div>

          <div className="relative">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="bg-black/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 md:p-12"
            >
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="flex items-center mb-4">
                    <img 
                      src={currentTestimonial.image} 
                      alt={currentTestimonial.name}
                      className="w-16 h-16 rounded-full mr-4"
                    />
                    <div>
                      <h3 className="text-xl font-semibold">{currentTestimonial.name}</h3>
                      <p className="text-gray-400">{currentTestimonial.age} years old • {currentTestimonial.location}</p>
                      <div className="flex items-center mt-1">
                        {[...Array(currentTestimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <Quote className="w-8 h-8 text-red-500 mb-3" />
                    <p className="text-lg text-gray-300 italic leading-relaxed">
                      "{currentTestimonial.quote}"
                    </p>
                  </div>
                  
                  <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
                    <h4 className="font-semibold text-red-500 mb-2">Results Achieved:</h4>
                    <p className="text-gray-300 mb-2">{currentTestimonial.results}</p>
                    <p className="text-sm text-gray-400">Program: {currentTestimonial.program} • Duration: {currentTestimonial.duration}</p>
                  </div>
                </div>
                
                <div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <h4 className="text-lg font-semibold text-red-500 mb-2">Before</h4>
                      <img 
                        src={currentTestimonial.before} 
                        alt="Before transformation"
                        className="w-full h-48 object-cover rounded-lg"
                      />
                    </div>
                    <div className="text-center">
                      <h4 className="text-lg font-semibold text-green-500 mb-2">After</h4>
                      <img 
                        src={currentTestimonial.after} 
                        alt="After transformation"
                        className="w-full h-48 object-cover rounded-lg"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Navigation Buttons */}
            <button 
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 bg-red-500 hover:bg-red-600 text-white rounded-full p-3 transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 bg-red-500 hover:bg-red-600 text-white rounded-full p-3 transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex ? 'bg-red-500' : 'bg-gray-600'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* All Testimonials Grid */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">More Success Stories</h2>
            <p className="text-xl text-gray-400">Join our community of transformed athletes</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="testimonial-card cursor-pointer"
                onClick={() => setCurrentIndex(index)}
              >
                <div className="flex items-center mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-sm text-gray-400">{testimonial.program}</p>
                    <div className="flex items-center mt-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 text-yellow-500 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-300 text-sm mb-4 line-clamp-3">
                  "{testimonial.quote}"
                </p>
                <div className="text-xs text-gray-500 border-t border-gray-700 pt-3">
                  <p>{testimonial.results}</p>
                  <p className="mt-1">{testimonial.duration}</p>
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
            Ready to Write Your Success Story?
          </h2>
          <p className="text-xl mb-8 text-gray-200">
            Join our community and start your transformation journey today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary text-lg px-8 py-4">
              Start Your Journey
            </button>
            <button className="btn-secondary text-lg px-8 py-4">
              View Programs
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;