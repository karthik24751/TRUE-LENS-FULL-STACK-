import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Eye, 
  Shield, 
  Zap, 
  Users, 
  TrendingUp, 
  ArrowRight,
  Play,
  CheckCircle,
  AlertTriangle,
  Brain,
  Globe,
  Lock
} from 'lucide-react';

const HomePage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroFeatures = [
    {
      icon: Brain,
      title: 'AI-Powered Detection',
      description: 'Advanced machine learning models detect deepfakes with 98.5% accuracy'
    },
    {
      icon: Zap,
      title: 'Real-Time Analysis',
      description: 'Get instant results with live progress updates and detailed reports'
    },
    {
      icon: Shield,
      title: 'Privacy First',
      description: 'All files automatically deleted after 24 hours. Zero data retention.'
    }
  ];

  const awarenessSlides = [
    {
      title: 'Deepfake Technology is Advancing',
      description: 'AI-generated content is becoming increasingly sophisticated and harder to detect.',
      image: '/api/placeholder/600/300',
      type: 'warning'
    },
    {
      title: 'Protect Yourself from AI Scams',
      description: 'Learn to identify fake videos, audio, and images before they fool you.',
      image: '/api/placeholder/600/300',
      type: 'info'
    },
    {
      title: 'Join the Fight for Digital Truth',
      description: 'Be part of a community dedicated to maintaining authenticity online.',
      image: '/api/placeholder/600/300',
      type: 'success'
    }
  ];

  const stats = [
    { label: 'Files Analyzed', value: '2.5M+', icon: TrendingUp },
    { label: 'Accuracy Rate', value: '98.5%', icon: CheckCircle },
    { label: 'Active Users', value: '100K+', icon: Users },
    { label: 'Threats Blocked', value: '50K+', icon: Shield }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % awarenessSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [awarenessSlides.length]);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 to-accent-900/20" />
        
        <div className="relative max-w-7xl mx-auto">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-8"
            >
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <Eye className="h-20 w-20 text-primary-400" />
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0"
                  >
                    <Eye className="h-20 w-20 text-accent-400 opacity-50" />
                  </motion.div>
                </div>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold mb-6">
                <span className="gradient-text">TrueLens</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-300 mb-4">
                The AI Reality Detector & Awareness System
              </p>
              
              <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                See the Truth Beyond AI
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            >
              <Link
                to="/detector"
                className="glass-button text-lg px-8 py-4 flex items-center justify-center space-x-2"
              >
                <span>Start Detecting</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              
              <button 
                onClick={() => window.open('https://www.youtube.com/watch?v=dQw4w9WgXcQ', '_blank')}
                className="flex items-center justify-center space-x-2 px-8 py-4 border border-white/20 rounded-lg text-white hover:bg-white/5 transition-colors duration-300"
              >
                <Play className="h-5 w-5" />
                <span>Watch Demo</span>
              </button>
            </motion.div>

            {/* Hero Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
            >
              {heroFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="glass-card p-6 text-center"
                >
                  <feature.icon className="h-12 w-12 text-primary-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center glass-card p-6"
              >
                <stat.icon className="h-8 w-8 text-primary-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awareness Carousel */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Digital Awareness Hub
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Stay informed about the latest AI threats and learn how to protect yourself
            </p>
          </div>

          <div className="relative">
            <div className="glass-card overflow-hidden rounded-xl">
              <div className="relative h-96">
                {awarenessSlides.map((slide, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0 }}
                    animate={{ 
                      opacity: index === currentSlide ? 1 : 0,
                      x: index === currentSlide ? 0 : 100
                    }}
                    transition={{ duration: 0.5 }}
                    className={`absolute inset-0 flex items-center ${
                      index === currentSlide ? 'block' : 'hidden'
                    }`}
                  >
                    <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
                      <div className="flex flex-col justify-center">
                        <div className="flex items-center mb-4">
                          {slide.type === 'warning' && (
                            <AlertTriangle className="h-6 w-6 text-yellow-400 mr-2" />
                          )}
                          {slide.type === 'info' && (
                            <Globe className="h-6 w-6 text-blue-400 mr-2" />
                          )}
                          {slide.type === 'success' && (
                            <Lock className="h-6 w-6 text-green-400 mr-2" />
                          )}
                        </div>
                        
                        <h3 className="text-2xl font-bold text-white mb-4">
                          {slide.title}
                        </h3>
                        
                        <p className="text-gray-400 mb-6">
                          {slide.description}
                        </p>
                        
                        <Link
                          to="/awareness"
                          className="glass-button w-fit"
                        >
                          Learn More
                        </Link>
                      </div>
                      
                      <div className="flex items-center justify-center">
                        <div className="w-full h-64 bg-gradient-to-br from-primary-600/20 to-accent-600/20 rounded-lg flex items-center justify-center">
                          <Eye className="h-16 w-16 text-primary-400 opacity-50" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Carousel Indicators */}
            <div className="flex justify-center mt-6 space-x-2">
              {awarenessSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                    index === currentSlide 
                      ? 'bg-primary-500' 
                      : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quick Upload Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="glass-card p-8"
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Detect AI Content?
            </h2>
            
            <p className="text-gray-400 mb-8">
              Upload your image, video, or audio file and get instant AI detection results
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/detector"
                className="glass-button text-lg px-8 py-4 flex items-center justify-center space-x-2"
              >
                <Eye className="h-5 w-5" />
                <span>Start Detection</span>
              </Link>
              
              <Link
                to="/awareness"
                className="px-8 py-4 border border-white/20 rounded-lg text-white hover:bg-white/5 transition-colors duration-300 flex items-center justify-center space-x-2"
              >
                <Shield className="h-5 w-5" />
                <span>Learn About AI Safety</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
