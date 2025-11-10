import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  Play, 
  ExternalLink,
  Brain,
  Eye,
  Users,
  TrendingUp,
  Award,
  ChevronRight,
  Search,
  Filter,
  X,
  ArrowRight,
  Star,
  Clock,
  MessageSquare,
  Share2,
  ThumbsUp
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const AwarenessPage = () => {
  const [articles, setArticles] = useState([]);
  const [stats, setStats] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [currentQuiz, setCurrentQuiz] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState([]);
  const [quizResult, setQuizResult] = useState(null);
  const [showQuiz, setShowQuiz] = useState(false);
  const [comparisonExamples, setComparisonExamples] = useState([]);
  const [showGallery, setShowGallery] = useState(false);
  const [selectedExample, setSelectedExample] = useState(null);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [showArticle, setShowArticle] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadMockData();
  }, []);

  const loadMockData = () => {
    // Load mock articles
    setArticles(mockArticles);
    setStats(mockStats);
    setQuizQuestions(mockQuizQuestions);
    setComparisonExamples(mockGalleryExamples);
  };

  const categories = [
    { id: 'all', name: 'All Topics', icon: BookOpen },
    { id: 'detection', name: 'Detection', icon: Eye },
    { id: 'scams', name: 'Scams', icon: AlertTriangle },
    { id: 'safety', name: 'Safety', icon: Shield }
  ];

  const filteredArticles = articles.filter(article => {
    const matchesCategory = activeCategory === 'all' || article.category === activeCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const startQuiz = () => {
    setShowQuiz(true);
    setCurrentQuiz(0);
    setQuizAnswers([]);
    setQuizResult(null);
  };

  const handleQuizAnswer = (answerIndex) => {
    const newAnswers = [...quizAnswers];
    newAnswers[currentQuiz] = answerIndex;
    setQuizAnswers(newAnswers);

    if (currentQuiz < quizQuestions.length - 1) {
      setCurrentQuiz(currentQuiz + 1);
    } else {
      submitQuiz(newAnswers);
    }
  };

  const submitQuiz = (answers) => {
    // Calculate score
    let correct = 0;
    answers.forEach((answer, index) => {
      if (answer === quizQuestions[index].correct) {
        correct++;
      }
    });
    
    const score = Math.round((correct / quizQuestions.length) * 100);
    const result = {
      score,
      correct,
      total: quizQuestions.length,
      passed: score >= 70,
      answers: answers.map((answer, index) => ({
        question: quizQuestions[index].question,
        userAnswer: quizQuestions[index].options[answer],
        correctAnswer: quizQuestions[index].options[quizQuestions[index].correct],
        isCorrect: answer === quizQuestions[index].correct
      }))
    };
    
    setQuizResult(result);
    toast.success(`Quiz completed! Score: ${score}%`);
  };

  const resetQuiz = () => {
    setShowQuiz(false);
    setCurrentQuiz(0);
    setQuizAnswers([]);
    setQuizResult(null);
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold gradient-text mb-4"
          >
            AI Awareness Hub
          </motion.h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Stay informed about AI threats, learn detection techniques, and protect yourself 
            from deepfakes and AI-generated misinformation.
          </p>
        </div>

        {/* Stats Overview */}
        {stats && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
          >
            <div className="glass-card p-6 text-center">
              <BookOpen className="h-8 w-8 text-primary-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">{stats.totalArticles}</div>
              <div className="text-gray-400 text-sm">Articles</div>
            </div>
            <div className="glass-card p-6 text-center">
              <Brain className="h-8 w-8 text-accent-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">{stats.totalQuizzes}</div>
              <div className="text-gray-400 text-sm">Quizzes</div>
            </div>
            <div className="glass-card p-6 text-center">
              <Users className="h-8 w-8 text-green-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">{stats.usersEducated.toLocaleString()}</div>
              <div className="text-gray-400 text-sm">Users Educated</div>
            </div>
            <div className="glass-card p-6 text-center">
              <TrendingUp className="h-8 w-8 text-red-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white">{stats.detectionRate}%</div>
              <div className="text-gray-400 text-sm">Detection Rate</div>
            </div>
          </motion.div>
        )}

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          <div className="glass-card p-6">
            <Brain className="h-12 w-12 text-primary-400 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Take the Quiz</h3>
            <p className="text-gray-400 mb-4">
              Test your knowledge about AI-generated content and deepfake detection.
            </p>
            <button
              onClick={startQuiz}
              className="glass-button w-full"
            >
              Start Quiz
            </button>
          </div>

          <div className="glass-card p-6">
            <Eye className="h-12 w-12 text-accent-400 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Real vs Fake</h3>
            <p className="text-gray-400 mb-4">
              Compare authentic content with AI-generated examples to train your eye.
            </p>
            <button 
              onClick={() => setShowGallery(true)}
              className="glass-button w-full"
            >
              View Gallery
            </button>
          </div>

          <div className="glass-card p-6">
            <Users className="h-12 w-12 text-green-400 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Join Community</h3>
            <p className="text-gray-400 mb-4">
              Connect with others, share experiences, and get help from experts.
            </p>
            <button 
              onClick={() => navigate('/community')}
              className="glass-button w-full"
            >
              Join Discussion
            </button>
          </div>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col md:flex-row gap-4 mb-8"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 glass-card border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary-500"
            />
          </div>
          
          <div className="flex space-x-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-3 rounded-lg transition-all duration-200 flex items-center space-x-2 ${
                  activeCategory === category.id
                    ? 'bg-primary-600 text-white'
                    : 'glass-card text-gray-400 hover:text-white'
                }`}
              >
                <category.icon className="h-4 w-4" />
                <span className="hidden md:inline">{category.name}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Articles Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          {filteredArticles.map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              className="glass-card overflow-hidden hover:scale-105 transition-transform duration-300"
            >
              <div className="h-48 bg-gradient-to-br from-primary-600/20 to-accent-600/20 relative overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 to-accent-600/20 hidden items-center justify-center">
                  <Eye className="h-16 w-16 text-primary-400 opacity-50" />
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    article.category === 'detection' ? 'bg-blue-500/20 text-blue-400' :
                    article.category === 'scams' ? 'bg-red-500/20 text-red-400' :
                    article.category === 'safety' ? 'bg-green-500/20 text-green-400' :
                    'bg-gray-500/20 text-gray-400'
                  }`}>
                    {article.category?.toUpperCase() || 'GENERAL'}
                  </span>
                  
                  <div className="flex items-center space-x-2 text-xs text-gray-500">
                    <Clock className="h-3 w-3" />
                    <span>{article.readTime}</span>
                  </div>
                </div>
                
                <h3 className="text-lg font-semibold text-white mb-2 line-clamp-2">
                  {article.title}
                </h3>
                
                <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                  {article.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-gray-500">By {article.author}</span>
                    <span className="text-xs text-gray-600">•</span>
                    <span className="text-xs text-gray-500">
                      {new Date(article.publishedAt).toLocaleDateString()}
                    </span>
                  </div>
                  
                  <button 
                    onClick={() => {
                      setSelectedArticle(article);
                      setShowArticle(true);
                    }}
                    className="flex items-center space-x-1 text-primary-400 hover:text-primary-300 transition-colors duration-200"
                  >
                    <span className="text-sm">Read More</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Quiz Modal */}
        {showQuiz && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              {!quizResult ? (
                <>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-white">AI Awareness Quiz</h2>
                    <button
                      onClick={resetQuiz}
                      className="text-gray-400 hover:text-white"
                    >
                      ×
                    </button>
                  </div>
                  
                  {quizQuestions.length > 0 && (
                    <>
                      <div className="mb-6">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-gray-400">
                            Question {currentQuiz + 1} of {quizQuestions.length}
                          </span>
                          <span className="text-primary-400">
                            {Math.round(((currentQuiz + 1) / quizQuestions.length) * 100)}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-primary-500 to-accent-500 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${((currentQuiz + 1) / quizQuestions.length) * 100}%` }}
                          />
                        </div>
                      </div>
                      
                      <div className="mb-8">
                        <h3 className="text-xl font-semibold text-white mb-6">
                          {quizQuestions[currentQuiz]?.question}
                        </h3>
                        
                        <div className="space-y-3">
                          {quizQuestions[currentQuiz]?.options.map((option, index) => (
                            <button
                              key={index}
                              onClick={() => handleQuizAnswer(index)}
                              className="w-full p-4 text-left glass-card hover:bg-white/10 transition-colors duration-200 rounded-lg"
                            >
                              <span className="text-white">{option}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </>
              ) : (
                <>
                  <div className="text-center mb-6">
                    <div className="flex justify-center mb-4">
                      {quizResult.passed ? (
                        <CheckCircle className="h-16 w-16 text-green-400" />
                      ) : (
                        <AlertTriangle className="h-16 w-16 text-yellow-400" />
                      )}
                    </div>
                    
                    <h2 className="text-2xl font-bold text-white mb-2">
                      Quiz Complete!
                    </h2>
                    
                    <div className="text-4xl font-bold gradient-text mb-2">
                      {quizResult.correct}/{quizResult.total}
                    </div>
                    
                    <p className="text-gray-400">
                      {quizResult.score}% - {quizResult.passed ? 'Passed!' : 'Keep Learning!'}
                    </p>
                  </div>
                  
                  <div className="flex space-x-4">
                    <button
                      onClick={resetQuiz}
                      className="flex-1 glass-button"
                    >
                      Retake Quiz
                    </button>
                    <button
                      onClick={resetQuiz}
                      className="flex-1 px-4 py-2 border border-white/20 rounded-lg text-white hover:bg-white/5 transition-colors duration-200"
                    >
                      Close
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          </div>
        )}

        {/* Gallery Modal */}
        <AnimatePresence>
          {showGallery && (
            <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[9999] flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-dark-100 rounded-xl p-6 max-w-6xl w-full max-h-[90vh] overflow-y-auto"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-white">Real vs Fake Gallery</h2>
                  <button
                    onClick={() => setShowGallery(false)}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors duration-200"
                  >
                    <X className="h-6 w-6 text-gray-400" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {comparisonExamples.map((example) => (
                    <motion.div
                      key={example.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="glass-card overflow-hidden hover:scale-105 transition-transform duration-300 cursor-pointer"
                      onClick={() => setSelectedExample(example)}
                    >
                      <div className="relative h-48">
                        <img
                          src={example.image || example.thumbnail || example.waveform}
                          alt={example.title}
                          className="w-full h-full object-cover"
                        />
                        <div className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-bold ${
                          example.category === 'Real' 
                            ? 'bg-green-500 text-white' 
                            : 'bg-red-500 text-white'
                        }`}>
                          {example.category}
                        </div>
                        <div className="absolute top-3 right-3 bg-black/70 px-2 py-1 rounded-full text-xs text-white">
                          {example.confidence}% Confidence
                        </div>
                      </div>
                      
                      <div className="p-4">
                        <h3 className="text-lg font-semibold text-white mb-2">{example.title}</h3>
                        <p className="text-gray-400 text-sm mb-3">{example.description}</p>
                        
                        <div className="space-y-1">
                          {example.indicators.slice(0, 2).map((indicator, index) => (
                            <div key={index} className="flex items-center space-x-2 text-xs text-gray-500">
                              <CheckCircle className="h-3 w-3 text-green-400" />
                              <span>{indicator}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Example Detail Modal */}
        <AnimatePresence>
          {selectedExample && (
            <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[10000] flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-dark-100 rounded-xl p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-white">{selectedExample.title}</h2>
                  <button
                    onClick={() => setSelectedExample(null)}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors duration-200"
                  >
                    <X className="h-6 w-6 text-gray-400" />
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <div className="relative mb-4">
                      <img
                        src={selectedExample.image || selectedExample.thumbnail || selectedExample.waveform}
                        alt={selectedExample.title}
                        className="w-full h-64 object-cover rounded-lg"
                      />
                      <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-sm font-bold ${
                        selectedExample.category === 'Real' 
                          ? 'bg-green-500 text-white' 
                          : 'bg-red-500 text-white'
                      }`}>
                        {selectedExample.category}
                      </div>
                    </div>
                    
                    <p className="text-gray-400 mb-4">{selectedExample.description}</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Detection Indicators</h3>
                    <div className="space-y-3 mb-6">
                      {selectedExample.indicators.map((indicator, index) => (
                        <div key={index} className="flex items-start space-x-3">
                          <CheckCircle className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-300">{indicator}</span>
                        </div>
                      ))}
                    </div>

                    <div className="glass-card p-4 mb-4">
                      <h4 className="text-white font-semibold mb-2">Confidence Score</h4>
                      <div className="flex items-center space-x-3">
                        <div className="flex-1 bg-gray-700 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              selectedExample.confidence > 90 ? 'bg-green-500' :
                              selectedExample.confidence > 70 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${selectedExample.confidence}%` }}
                          />
                        </div>
                        <span className="text-white font-semibold">{selectedExample.confidence}%</span>
                      </div>
                    </div>

                    <div className="flex space-x-3">
                      <button
                        onClick={() => toast.success('Analysis details copied!')}
                        className="flex-1 glass-button flex items-center justify-center space-x-2"
                      >
                        <Share2 className="h-4 w-4" />
                        <span>Share</span>
                      </button>
                      <button
                        onClick={() => toast.success('Added to learning collection!')}
                        className="flex-1 glass-button flex items-center justify-center space-x-2"
                      >
                        <Star className="h-4 w-4" />
                        <span>Save</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Article Detail Modal */}
        <AnimatePresence>
          {showArticle && selectedArticle && (
            <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-60 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-dark-100 rounded-xl p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      selectedArticle.category === 'detection' ? 'bg-blue-500/20 text-blue-400' :
                      selectedArticle.category === 'scams' ? 'bg-red-500/20 text-red-400' :
                      selectedArticle.category === 'safety' ? 'bg-green-500/20 text-green-400' :
                      'bg-gray-500/20 text-gray-400'
                    }`}>
                      {selectedArticle.category?.toUpperCase() || 'GENERAL'}
                    </span>
                    <div className="flex items-center space-x-2 text-sm text-gray-400">
                      <Clock className="h-4 w-4" />
                      <span>{selectedArticle.readTime}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowArticle(false)}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors duration-200"
                  >
                    <X className="h-6 w-6 text-gray-400" />
                  </button>
                </div>

                <div className="mb-6">
                  <img
                    src={selectedArticle.image}
                    alt={selectedArticle.title}
                    className="w-full h-64 object-cover rounded-lg mb-4"
                  />
                  
                  <h1 className="text-3xl font-bold text-white mb-4">
                    {selectedArticle.title}
                  </h1>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-400 mb-6">
                    <span>By {selectedArticle.author}</span>
                    <span>•</span>
                    <span>{new Date(selectedArticle.publishedAt).toLocaleDateString()}</span>
                    <span>•</span>
                    <div className="flex items-center space-x-1">
                      <MessageSquare className="h-4 w-4" />
                      <span>24 comments</span>
                    </div>
                  </div>
                </div>

                <div className="prose prose-invert max-w-none">
                  <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                    {selectedArticle.description}
                  </p>
                  
                  <div className="text-gray-300 leading-relaxed space-y-4">
                    <p>
                      {selectedArticle.content}
                    </p>
                    
                    <h3 className="text-xl font-semibold text-white mt-8 mb-4">Key Takeaways</h3>
                    <ul className="space-y-2">
                      <li>• Understanding the latest AI detection techniques</li>
                      <li>• Recognizing common patterns in synthetic content</li>
                      <li>• Protecting yourself from misinformation campaigns</li>
                      <li>• Building awareness in your community</li>
                    </ul>
                    
                    <h3 className="text-xl font-semibold text-white mt-8 mb-4">Related Topics</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedArticle.tags?.map((tag, index) => (
                        <span key={index} className="px-3 py-1 bg-primary-600/20 text-primary-400 rounded-full text-sm">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/10">
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => toast.success('Article liked!')}
                      className="flex items-center space-x-2 text-gray-400 hover:text-primary-400 transition-colors"
                    >
                      <ThumbsUp className="h-5 w-5" />
                      <span>Like</span>
                    </button>
                    <button
                      onClick={() => toast.success('Article shared!')}
                      className="flex items-center space-x-2 text-gray-400 hover:text-primary-400 transition-colors"
                    >
                      <Share2 className="h-5 w-5" />
                      <span>Share</span>
                    </button>
                  </div>
                  
                  <button
                    onClick={() => setShowArticle(false)}
                    className="glass-button px-6 py-2"
                  >
                    Close Article
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

// Mock Data
const mockStats = {
  totalArticles: 156,
  totalQuizzes: 12,
  usersEducated: 8432,
  detectionRate: 94.7
};

const mockArticles = [
  {
    id: 1,
    title: "How to Spot Deepfake Videos: A Complete Guide",
    description: "Learn the telltale signs of AI-generated videos and protect yourself from misinformation.",
    category: "detection",
    author: "Dr. Sarah Chen",
    publishedAt: "2024-01-15",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400",
    content: "Deepfake technology has become increasingly sophisticated, making it crucial to understand how to identify artificially generated content...",
    tags: ["deepfake", "detection", "AI", "video"]
  },
  {
    id: 2,
    title: "The Rise of AI-Generated Scams: What You Need to Know",
    description: "Understand how scammers are using AI to create convincing fake content and how to protect yourself.",
    category: "scams",
    author: "Mark Rodriguez",
    publishedAt: "2024-01-12",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400",
    content: "AI-powered scams are becoming more prevalent and sophisticated. Here's what you need to know to stay safe...",
    tags: ["scams", "AI", "security", "fraud"]
  },
  {
    id: 3,
    title: "Digital Safety in the Age of AI: Best Practices",
    description: "Essential safety tips for navigating the digital world filled with AI-generated content.",
    category: "safety",
    author: "Lisa Park",
    publishedAt: "2024-01-10",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400",
    content: "As AI technology advances, it's more important than ever to practice good digital hygiene...",
    tags: ["safety", "digital", "AI", "privacy"]
  },
  {
    id: 4,
    title: "Understanding Audio Deepfakes and Voice Cloning",
    description: "How AI can clone voices and what this means for audio content verification.",
    category: "detection",
    author: "Dr. James Wilson",
    publishedAt: "2024-01-08",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=400",
    content: "Voice cloning technology has reached a point where it can fool even close family members...",
    tags: ["audio", "deepfake", "voice", "detection"]
  },
  {
    id: 5,
    title: "The Psychology Behind AI-Generated Misinformation",
    description: "Why people fall for AI-generated fake content and how to build resistance.",
    category: "safety",
    author: "Dr. Emma Thompson",
    publishedAt: "2024-01-05",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    content: "Understanding the psychological factors that make AI-generated content effective is key to building defenses...",
    tags: ["psychology", "misinformation", "AI", "behavior"]
  }
];

const mockQuizQuestions = [
  {
    id: 1,
    question: "What is the most reliable way to detect a deepfake video?",
    options: [
      "Check for unnatural blinking patterns",
      "Look for inconsistent lighting",
      "Use multiple detection methods together",
      "Check the video quality"
    ],
    correct: 2,
    explanation: "No single method is 100% reliable. Using multiple detection techniques together provides the best results."
  },
  {
    id: 2,
    question: "Which of these is a common sign of AI-generated text?",
    options: [
      "Perfect grammar",
      "Repetitive phrases or patterns",
      "Long sentences",
      "Technical vocabulary"
    ],
    correct: 1,
    explanation: "AI-generated text often contains repetitive patterns or phrases that human writers typically avoid."
  },
  {
    id: 3,
    question: "What should you do if you suspect content is AI-generated?",
    options: [
      "Share it immediately",
      "Ignore it completely",
      "Verify through multiple sources",
      "Report it to authorities"
    ],
    correct: 2,
    explanation: "Always verify suspicious content through multiple reliable sources before taking any action."
  },
  {
    id: 4,
    question: "Which technology is commonly used to create deepfake videos?",
    options: [
      "Machine Learning",
      "Blockchain",
      "Quantum Computing",
      "Virtual Reality"
    ],
    correct: 0,
    explanation: "Machine Learning, specifically Generative Adversarial Networks (GANs), is the primary technology behind deepfakes."
  },
  {
    id: 5,
    question: "What is the best defense against AI-generated misinformation?",
    options: [
      "Avoiding social media",
      "Critical thinking and media literacy",
      "Using only mainstream sources",
      "Relying on fact-checkers only"
    ],
    correct: 1,
    explanation: "Developing critical thinking skills and media literacy is the most effective long-term defense against misinformation."
  }
];

const mockGalleryExamples = [
  {
    id: 1,
    type: "image",
    category: "Real",
    title: "Authentic Portrait",
    description: "Natural lighting, consistent shadows, realistic skin texture",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    indicators: ["Natural skin texture", "Consistent lighting", "Realistic eye reflections"],
    confidence: 98
  },
  {
    id: 2,
    type: "image",
    category: "Fake",
    title: "AI-Generated Face",
    description: "Subtle inconsistencies in facial features and lighting",
    image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400",
    indicators: ["Asymmetrical features", "Unnatural skin smoothness", "Inconsistent hair texture"],
    confidence: 89
  },
  {
    id: 3,
    type: "video",
    category: "Real",
    title: "Authentic Video",
    description: "Natural movement patterns and consistent audio sync",
    thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400",
    indicators: ["Natural blinking", "Consistent audio-visual sync", "Realistic movement"],
    confidence: 96
  },
  {
    id: 4,
    type: "video",
    category: "Fake",
    title: "Deepfake Video",
    description: "Subtle temporal inconsistencies and unnatural facial movements",
    thumbnail: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=400",
    indicators: ["Unnatural facial movements", "Temporal inconsistencies", "Audio mismatch"],
    confidence: 92
  },
  {
    id: 5,
    type: "audio",
    category: "Real",
    title: "Authentic Voice",
    description: "Natural speech patterns and breathing",
    waveform: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=400",
    indicators: ["Natural breathing patterns", "Consistent voice characteristics", "Realistic background noise"],
    confidence: 94
  },
  {
    id: 6,
    type: "audio",
    category: "Fake",
    title: "AI-Generated Voice",
    description: "Subtle artifacts and unnatural speech patterns",
    waveform: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400",
    indicators: ["Unnatural speech rhythm", "Audio artifacts", "Inconsistent tone"],
    confidence: 87
  }
];

export default AwarenessPage;
