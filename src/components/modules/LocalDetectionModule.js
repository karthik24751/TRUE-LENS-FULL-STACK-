import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Lock, Shield, Cpu, Eye, Upload, X, CheckCircle, AlertTriangle, Zap } from 'lucide-react';

const LocalDetectionModule = ({ isActive, onClose }) => {
  const [isModelLoaded, setIsModelLoaded] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [privacyMode, setPrivacyMode] = useState(true);

  // Simulate TensorFlow.js model loading
  const loadModel = async () => {
    setLoadingProgress(0);
    
    for (let i = 0; i <= 100; i += 5) {
      setLoadingProgress(i);
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    
    setIsModelLoaded(true);
  };

  // Simulate local analysis
  const analyzeLocally = async (file) => {
    setIsAnalyzing(true);
    
    // Simulate on-device processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const result = {
      isDeepfake: Math.random() > 0.6,
      confidence: Math.random() * 30 + 70,
      processingTime: (Math.random() * 2 + 0.5).toFixed(2),
      modelVersion: 'TrueLens-Local-v2.1',
      privacyScore: 100,
      dataStored: false
    };
    
    setAnalysisResult(result);
    setIsAnalyzing(false);
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setUploadedFile(file);
      setAnalysisResult(null);
      if (isModelLoaded) {
        analyzeLocally(file);
      }
    }
  };

  useEffect(() => {
    if (isActive && !isModelLoaded) {
      loadModel();
    }
  }, [isActive, isModelLoaded]);

  if (!isActive) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-slate-900 via-green-900 to-slate-900 rounded-3xl p-8 max-w-5xl w-full mx-auto shadow-2xl border border-green-500/30 relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <motion.button
          whileHover={{ scale: 1.1, rotate: 90 }}
          onClick={onClose}
          className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-200 z-10"
        >
          <X className="h-6 w-6 text-white" />
        </motion.button>

        <div className="relative z-10">
          <motion.div className="text-center mb-8">
            <motion.div
              animate={{ 
                rotate: 360,
                scale: privacyMode ? [1, 1.1, 1] : 1
              }}
              transition={{ 
                rotate: { duration: 8, repeat: Infinity, ease: "linear" },
                scale: { duration: 2, repeat: Infinity }
              }}
              className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-green-500/50"
            >
              <Lock className="h-10 w-10 text-white" />
            </motion.div>
            
            <h2 className="text-4xl font-bold text-white mb-2">Privacy-First Local Detection</h2>
            <p className="text-green-300 text-lg">On-device analysis without data upload</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Privacy & Model Status */}
            <div className="space-y-6">
              {/* Privacy Indicators */}
              <div className="backdrop-blur-xl bg-white/10 border border-green-500/30 rounded-2xl p-6">
                <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                  <Shield className="h-6 w-6 mr-2 text-green-400" />
                  Privacy Protection
                </h3>
                
                <div className="space-y-4">
                  {[
                    { label: 'Data Stays Local', status: true, desc: 'No files uploaded to servers' },
                    { label: 'Zero Tracking', status: true, desc: 'No user behavior monitoring' },
                    { label: 'Offline Capable', status: true, desc: 'Works without internet' },
                    { label: 'Encrypted Processing', status: true, desc: 'Memory encryption active' }
                  ].map((item, index) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center justify-between p-3 bg-green-500/10 rounded-lg border border-green-500/20"
                    >
                      <div>
                        <div className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-400 mr-2" />
                          <span className="text-white font-medium">{item.label}</span>
                        </div>
                        <p className="text-gray-300 text-sm ml-6">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Model Status */}
              <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6">
                <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                  <Cpu className="h-6 w-6 mr-2 text-blue-400" />
                  Local AI Model
                </h3>
                
                {!isModelLoaded ? (
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Loading Model...</span>
                      <span className="text-green-400">{loadingProgress}%</span>
                    </div>
                    
                    <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-green-500 to-emerald-600"
                        style={{ width: `${loadingProgress}%` }}
                        transition={{ duration: 0.1 }}
                      />
                    </div>
                    
                    <p className="text-gray-300 text-sm">Downloading TensorFlow.js model...</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center text-green-400">
                      <CheckCircle className="h-5 w-5 mr-2" />
                      <span>Model Ready</span>
                    </div>
                    
                    <div className="text-sm text-gray-300 space-y-1">
                      <div className="flex justify-between">
                        <span>Model Version:</span>
                        <span className="text-white">TrueLens-Local-v2.1</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Model Size:</span>
                        <span className="text-white">47.2 MB</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Accuracy:</span>
                        <span className="text-green-400">96.8%</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Upload & Analysis */}
            <div className="space-y-6">
              {/* File Upload */}
              <div className="backdrop-blur-xl bg-white/10 border border-green-500/30 rounded-2xl p-6">
                <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                  <Upload className="h-6 w-6 mr-2 text-green-400" />
                  Local Analysis
                </h3>
                
                <input
                  type="file"
                  accept="image/*,video/*"
                  onChange={handleFileUpload}
                  disabled={!isModelLoaded}
                  className="hidden"
                  id="local-upload"
                />
                
                <motion.label
                  htmlFor="local-upload"
                  whileHover={isModelLoaded ? { scale: 1.02 } : {}}
                  whileTap={isModelLoaded ? { scale: 0.98 } : {}}
                  className={`block border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors duration-300 ${
                    isModelLoaded 
                      ? 'border-green-500/50 hover:border-green-400 bg-gradient-to-br from-green-500/5 to-emerald-500/5' 
                      : 'border-gray-500/50 bg-gray-500/5 cursor-not-allowed'
                  }`}
                >
                  <motion.div
                    animate={isModelLoaded ? { y: [-3, 3, -3] } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                    className={`w-16 h-16 mx-auto mb-4 rounded-xl flex items-center justify-center ${
                      isModelLoaded ? 'bg-gradient-to-br from-green-500 to-emerald-600' : 'bg-gray-600'
                    }`}
                  >
                    <Eye className="h-8 w-8 text-white" />
                  </motion.div>
                  
                  <p className={`font-medium mb-2 ${isModelLoaded ? 'text-white' : 'text-gray-400'}`}>
                    {isModelLoaded ? 'Analyze Locally' : 'Loading Model...'}
                  </p>
                  <p className="text-gray-400 text-sm">
                    {isModelLoaded ? 'Your data never leaves this device' : 'Please wait for model to load'}
                  </p>
                </motion.label>

                {uploadedFile && (
                  <div className="mt-4 p-4 bg-white/5 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="text-white font-medium">{uploadedFile.name}</span>
                      <span className="text-green-400 text-sm">
                        {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Analysis Results */}
              {isAnalyzing && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="backdrop-blur-xl bg-white/10 border border-green-500/30 rounded-2xl p-6"
                >
                  <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    >
                      <Zap className="h-6 w-6 mr-2 text-green-400" />
                    </motion.div>
                    Processing Locally...
                  </h3>
                  
                  <div className="text-center">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="text-green-300"
                    >
                      Running on-device AI analysis...
                    </motion.div>
                  </div>
                </motion.div>
              )}

              {analysisResult && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`backdrop-blur-xl border-2 rounded-2xl p-6 ${
                    analysisResult.isDeepfake 
                      ? 'border-red-500/50 bg-red-500/10' 
                      : 'border-green-500/50 bg-green-500/10'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      {analysisResult.isDeepfake ? (
                        <AlertTriangle className="h-8 w-8 text-red-400 mr-3" />
                      ) : (
                        <Shield className="h-8 w-8 text-green-400 mr-3" />
                      )}
                      <div>
                        <h3 className="text-xl font-bold text-white">
                          {analysisResult.isDeepfake ? 'Deepfake Detected' : 'Authentic Content'}
                        </h3>
                        <p className="text-sm text-gray-300">
                          {analysisResult.confidence.toFixed(1)}% Confidence
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Processing Time:</span>
                        <span className="text-white">{analysisResult.processingTime}s</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Model Version:</span>
                        <span className="text-white">{analysisResult.modelVersion}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Privacy Score:</span>
                        <span className="text-green-400">{analysisResult.privacyScore}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Data Stored:</span>
                        <span className="text-green-400">None</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default LocalDetectionModule;
