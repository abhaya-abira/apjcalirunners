import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Visit Us",
      content: ["123 Fitness Street", "New York, NY 10001", "United States"]
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Call Us",
      content: ["+1 (555) 123-4567", "+1 (555) 987-6543"]
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email Us",
      content: ["info@yourbrand.com", "support@yourbrand.com"]
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Hours",
      content: ["Mon-Fri: 6AM - 10PM", "Sat-Sun: 8AM - 8PM"]
    }
  ];

  const socialMedia = [
    { name: 'Instagram', url: '#', color: 'bg-pink-600' },
    { name: 'YouTube', url: '#', color: 'bg-red-600' },
    { name: 'Facebook', url: '#', color: 'bg-blue-600' },
    { name: 'Twitter', url: '#', color: 'bg-blue-400' },
    { name: 'TikTok', url: '#', color: 'bg-black' }
  ];

  const faqs = [
    {
      question: "How do I get started?",
      answer: "Simply choose a program that matches your fitness level and goals. We have options for complete beginners to advanced athletes."
    },
    {
      question: "Do I need equipment?",
      answer: "Most of our programs use bodyweight exercises only. Some advanced programs may require basic equipment like pull-up bars."
    },
    {
      question: "Can I train if I'm a complete beginner?",
      answer: "Absolutely! Our Foundation Builder program is specifically designed for beginners with no prior experience."
    },
    {
      question: "How do I access the training videos?",
      answer: "Once you enroll, you'll get access to our online platform with all video content, progress tracking, and community features."
    }
  ];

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
              Get in <span className="text-gradient">Touch</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Ready to start your calisthenics journey? Have questions about our programs? 
              We're here to help you every step of the way.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-6 bg-black/50 backdrop-blur-sm border border-gray-700 rounded-lg"
              >
                <div className="text-red-500 mb-4 flex justify-center">
                  {info.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{info.title}</h3>
                <div className="text-gray-400 space-y-1">
                  {info.content.map((line, lineIndex) => (
                    <p key={lineIndex}>{line}</p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold mb-6">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    className="form-input"
                    required
                  />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your Email"
                    className="form-input"
                    required
                  />
                </div>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Subject"
                  className="form-input"
                  required
                />
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message"
                  rows={6}
                  className="form-input resize-none"
                  required
                ></textarea>
                <button type="submit" className="btn-primary w-full text-lg py-4">
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </button>
              </form>
            </motion.div>

            {/* Map & Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold mb-6">Find Our Training Center</h2>
              
              {/* Google Maps Embed */}
              <div className="mb-8 rounded-lg overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9665168936425!2d-74.00599408459379!3d40.71958407923081!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a311e99b557%3A0xc0c6b8f0e9b1b0f0!2s123%20Fitness%20St%2C%20New%20York%2C%20NY%2010001!5e0!3m2!1sen!2sus!4v1638360000000!5m2!1sen!2sus"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>

              {/* Social Media */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
                <div className="flex flex-wrap gap-3">
                  {socialMedia.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      className={`${social.color} hover:opacity-80 text-white px-4 py-2 rounded-lg font-medium transition-opacity`}
                    >
                      {social.name}
                    </a>
                  ))}
                </div>
              </div>

              {/* Quick Response */}
              <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <MessageCircle className="w-6 h-6 text-green-500 mr-3" />
                  <h3 className="text-xl font-semibold">Quick Response</h3>
                </div>
                <p className="text-gray-300 mb-4">
                  We typically respond to messages within 2-4 hours during business hours. 
                  For urgent matters, please call us directly.
                </p>
                <div className="flex items-center text-sm text-gray-400">
                  <Clock className="w-4 h-4 mr-2" />
                  <span>Average response time: 2 hours</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-400">Quick answers to common questions</p>
          </div>
          
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-black/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6"
              >
                <h3 className="text-lg font-semibold text-red-500 mb-3">{faq.question}</h3>
                <p className="text-gray-300">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-secondary">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Start Training?
          </h2>
          <p className="text-xl mb-8 text-gray-200">
            Don't wait any longer. Your transformation journey starts with a single step.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary text-lg px-8 py-4">
              Browse Programs
            </button>
            <button className="btn-secondary text-lg px-8 py-4">
              Book Free Consultation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;