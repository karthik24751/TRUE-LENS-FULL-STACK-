import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, Scan, Search, Award, Chrome, Users, Globe, Database,
  X, Upload, Shield, CheckCircle, AlertTriangle, Star, Map, QrCode,
  TrendingUp, Eye, Zap, Download, Settings, Bell, Lock, Hash
} from 'lucide-react';

// Victim Protection & Report Hub
export const VictimProtectionModule = ({ isActive, onClose }) => {
  const [reportData, setReportData] = useState({
    type: 'deepfake',
    evidence: null,
    description: '',
    severity: 'high'
  });

  if (!isActive) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-slate-900 via-amber-900 to-slate-900 rounded-3xl p-8 max-w-4xl w-full mx-auto shadow-2xl border border-amber-500/30 relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20">
          <X className="h-6 w-6 text-white" />
        </button>

        <div className="relative z-10">
          <div className="text-center mb-8">
            <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-2xl flex items-center justify-center">
              <FileText className="h-10 w-10 text-white" />
            </div>
            <h2 className="text-4xl font-bold text-white mb-2">Victim Protection Hub</h2>
            <p className="text-amber-300 text-lg">Secure reporting and evidence collection</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="backdrop-blur-xl bg-white/10 border border-amber-500/30 rounded-2xl p-6">
                <h3 className="text-xl font-semibold text-white mb-4">Report Incident</h3>
                
                <div className="space-y-4">
                  <select 
                    value={reportData.type}
                    onChange={(e) => setReportData(prev => ({ ...prev, type: e.target.value }))}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
                  >
                    <option value="deepfake">Deepfake Harassment</option>
                    <option value="voice_clone">Voice Cloning Scam</option>
                    <option value="identity_theft">Identity Theft</option>
                    <option value="financial_fraud">Financial Fraud</option>
                  </select>

                  <textarea
                    placeholder="Describe the incident..."
                    value={reportData.description}
                    onChange={(e) => setReportData(prev => ({ ...prev, description: e.target.value }))}
                    className="w-full h-32 bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white resize-none"
                  />

                  <input
                    type="file"
                    accept="image/*,video/*,audio/*"
                    onChange={(e) => setReportData(prev => ({ ...prev, evidence: e.target.files[0] }))}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white"
                  />

                  <button className="w-full py-3 bg-gradient-to-r from-amber-600 to-yellow-600 rounded-xl text-white font-medium">
                    Submit Secure Report
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6">
                <h3 className="text-xl font-semibold text-white mb-4">Security Features</h3>
                
                <div className="space-y-3">
                  {[
                    'End-to-end encryption',
                    'Anonymous reporting option',
                    'Legal document generation',
                    'Evidence chain of custody',
                    'Law enforcement integration'
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center text-green-400">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      <span className="text-white">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// Digital Watermark Scanner
export const WatermarkScannerModule = ({ isActive, onClose }) => {
  const [scanResult, setScanResult] = useState(null);
  const [isScanning, setIsScanning] = useState(false);

  const scanForWatermarks = async () => {
    setIsScanning(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setScanResult({
      hasWatermark: Math.random() > 0.5,
      watermarkType: 'Adobe Content Authenticity',
      confidence: Math.random() * 30 + 70,
      embedded: Math.random() > 0.7
    });
    
    setIsScanning(false);
  };

  if (!isActive) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-slate-900 via-teal-900 to-slate-900 rounded-3xl p-8 max-w-4xl w-full mx-auto shadow-2xl border border-teal-500/30 relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20">
          <X className="h-6 w-6 text-white" />
        </button>

        <div className="relative z-10">
          <div className="text-center mb-8">
            <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-2xl flex items-center justify-center">
              <Scan className="h-10 w-10 text-white" />
            </div>
            <h2 className="text-4xl font-bold text-white mb-2">Digital Watermark Scanner</h2>
            <p className="text-teal-300 text-lg">Detect and embed authenticity watermarks</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="backdrop-blur-xl bg-white/10 border border-teal-500/30 rounded-2xl p-6">
              <h3 className="text-xl font-semibold text-white mb-4">Watermark Detection</h3>
              
              <input type="file" accept="image/*" className="w-full mb-4 bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white" />
              
              <button 
                onClick={scanForWatermarks}
                disabled={isScanning}
                className="w-full py-3 bg-gradient-to-r from-teal-600 to-cyan-600 rounded-xl text-white font-medium disabled:opacity-50"
              >
                {isScanning ? 'Scanning...' : 'Scan for Watermarks'}
              </button>

              {scanResult && (
                <div className={`mt-4 p-4 rounded-xl border-2 ${
                  scanResult.hasWatermark ? 'border-green-500 bg-green-500/20' : 'border-red-500 bg-red-500/20'
                }`}>
                  <div className="flex items-center mb-2">
                    {scanResult.hasWatermark ? (
                      <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
                    ) : (
                      <AlertTriangle className="h-5 w-5 text-red-400 mr-2" />
                    )}
                    <span className="text-white font-semibold">
                      {scanResult.hasWatermark ? 'Watermark Detected' : 'No Watermark Found'}
                    </span>
                  </div>
                  {scanResult.hasWatermark && (
                    <div className="text-sm text-gray-300">
                      <p>Type: {scanResult.watermarkType}</p>
                      <p>Confidence: {scanResult.confidence.toFixed(1)}%</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6">
              <h3 className="text-xl font-semibold text-white mb-4">Embed Watermark</h3>
              
              <div className="space-y-4">
                <input type="file" accept="image/*" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white" />
                
                <select className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white">
                  <option>TrueLens Authenticity Mark</option>
                  <option>Adobe Content Credentials</option>
                  <option>Custom Watermark</option>
                </select>

                <button className="w-full py-3 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-xl text-white font-medium">
                  Embed Watermark
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// AI Source & Model Tracker
export const ModelTrackerModule = ({ isActive, onClose }) => {
  const [analysisResult, setAnalysisResult] = useState(null);

  const analyzeSource = async () => {
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setAnalysisResult({
      detectedModel: 'Midjourney v6',
      confidence: 89.3,
      characteristics: [
        'Signature noise patterns',
        'Specific color grading',
        'Typical compression artifacts'
      ],
      metadata: {
        likely_version: 'v6.0',
        training_data: '2024-Q1',
        architecture: 'Diffusion-based'
      }
    });
  };

  if (!isActive) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 rounded-3xl p-8 max-w-4xl w-full mx-auto shadow-2xl border border-indigo-500/30 relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20">
          <X className="h-6 w-6 text-white" />
        </button>

        <div className="relative z-10">
          <div className="text-center mb-8">
            <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-2xl flex items-center justify-center">
              <Search className="h-10 w-10 text-white" />
            </div>
            <h2 className="text-4xl font-bold text-white mb-2">AI Source & Model Tracker</h2>
            <p className="text-indigo-300 text-lg">Identify which AI model created the content</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="backdrop-blur-xl bg-white/10 border border-indigo-500/30 rounded-2xl p-6">
              <h3 className="text-xl font-semibold text-white mb-4">Upload for Analysis</h3>
              
              <input type="file" accept="image/*,video/*" className="w-full mb-4 bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white" />
              
              <button 
                onClick={analyzeSource}
                className="w-full py-3 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-xl text-white font-medium"
              >
                Analyze AI Source
              </button>
            </div>

            {analysisResult && (
              <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6">
                <h3 className="text-xl font-semibold text-white mb-4">Detection Results</h3>
                
                <div className="space-y-4">
                  <div className="p-4 bg-indigo-500/20 rounded-lg border border-indigo-500/30">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white font-semibold">{analysisResult.detectedModel}</span>
                      <span className="text-indigo-400">{analysisResult.confidence}%</span>
                    </div>
                    
                    <div className="space-y-2">
                      <h4 className="text-white font-medium">Characteristics:</h4>
                      {analysisResult.characteristics.map((char, index) => (
                        <div key={index} className="flex items-center text-gray-300 text-sm">
                          <div className="w-2 h-2 bg-indigo-400 rounded-full mr-2" />
                          {char}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="text-sm text-gray-300 space-y-1">
                    <div className="flex justify-between">
                      <span>Version:</span>
                      <span className="text-white">{analysisResult.metadata.likely_version}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Training Data:</span>
                      <span className="text-white">{analysisResult.metadata.training_data}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Architecture:</span>
                      <span className="text-white">{analysisResult.metadata.architecture}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// Community Fact-Check Collaboration
export const CommunityCheckModule = ({ isActive, onClose }) => {
  const [userRank, setUserRank] = useState('AI Watcher');
  const [votes, setVotes] = useState([]);

  if (!isActive) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-slate-900 via-orange-900 to-slate-900 rounded-3xl p-8 max-w-5xl w-full mx-auto shadow-2xl border border-orange-500/30 relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20">
          <X className="h-6 w-6 text-white" />
        </button>

        <div className="relative z-10">
          <div className="text-center mb-8">
            <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center">
              <Users className="h-10 w-10 text-white" />
            </div>
            <h2 className="text-4xl font-bold text-white mb-2">Community Fact-Check</h2>
            <p className="text-orange-300 text-lg">Collaborative verification with rankings</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="backdrop-blur-xl bg-white/10 border border-orange-500/30 rounded-2xl p-6">
              <h3 className="text-xl font-semibold text-white mb-4">Your Profile</h3>
              
              <div className="text-center mb-4">
                <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center">
                  <Star className="h-8 w-8 text-white" />
                </div>
                <h4 className="text-white font-bold">{userRank}</h4>
                <div className="flex justify-center mt-2">
                  {[...Array(3)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Accuracy:</span>
                  <span className="text-green-400">94.2%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Votes Cast:</span>
                  <span className="text-white">247</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Reputation:</span>
                  <span className="text-orange-400">1,420</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-xl font-semibold text-white">Pending Verifications</h3>
              
              {[
                { id: 1, content: 'Suspicious celebrity endorsement video', votes: 23, consensus: 'fake' },
                { id: 2, content: 'Political deepfake allegation', votes: 45, consensus: 'real' },
                { id: 3, content: 'AI-generated product review', votes: 12, consensus: 'pending' }
              ].map((item, index) => (
                <div key={item.id} className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-xl p-4">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="text-white font-medium">{item.content}</h4>
                    <span className="text-gray-400 text-sm">{item.votes} votes</span>
                  </div>
                  
                  <div className="flex space-x-3">
                    <button className="px-4 py-2 bg-green-600 hover:bg-green-500 rounded-lg text-white text-sm">
                      Real
                    </button>
                    <button className="px-4 py-2 bg-red-600 hover:bg-red-500 rounded-lg text-white text-sm">
                      Fake
                    </button>
                    <button className="px-4 py-2 bg-gray-600 hover:bg-gray-500 rounded-lg text-white text-sm">
                      Unsure
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default {
  VictimProtectionModule,
  WatermarkScannerModule,
  ModelTrackerModule,
  CommunityCheckModule
};
