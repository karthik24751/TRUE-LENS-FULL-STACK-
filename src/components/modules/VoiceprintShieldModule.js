import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  Mic, MicOff, Play, Pause, Square, Volume2, VolumeX, 
  Shield, AlertTriangle, CheckCircle, Waves, X, Upload,
  RotateCcw, Download, Eye, Zap, Brain, Cpu, Star
} from 'lucide-react';

const VoiceprintShieldModule = ({ isActive, onClose }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [audioFile, setAudioFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [voiceprintData, setVoiceprintData] = useState(null);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [waveformData, setWaveformData] = useState([]);
  const [spectrogramData, setSpectrogramData] = useState([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [registeredVoiceprint, setRegisteredVoiceprint] = useState(null);
  
  const canvasRef = useRef(null);
  const audioRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null);

  // Generate mock waveform data
  const generateWaveform = () => {
    return Array.from({ length: 200 }, (_, i) => ({
      x: i,
      amplitude: Math.sin(i * 0.1) * Math.random() * 0.8 + 0.2,
      frequency: Math.random() * 1000 + 200
    }));
  };

  // Generate mock spectrogram data
  const generateSpectrogram = () => {
    return Array.from({ length: 50 }, (_, i) => 
      Array.from({ length: 100 }, (_, j) => ({
        x: j,
        y: i,
        intensity: Math.random() * 255,
        frequency: (i + 1) * 100
      }))
    );
  };

  // Start recording
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      
      const chunks = [];
      mediaRecorder.ondataavailable = (event) => {
        chunks.push(event.data);
      };
      
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/wav' });
        const file = new File([blob], 'recorded_voice.wav', { type: 'audio/wav' });
        setAudioFile(file);
        analyzeVoice(file);
      };
      
      mediaRecorder.start();
      setIsRecording(true);
      
      // Generate real-time waveform
      const interval = setInterval(() => {
        setWaveformData(generateWaveform());
      }, 100);
      
      setTimeout(() => {
        clearInterval(interval);
      }, 10000);
      
    } catch (error) {
      console.error('Error accessing microphone:', error);
    }
  };

  // Stop recording
  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      streamRef.current?.getTracks().forEach(track => track.stop());
      setIsRecording(false);
    }
  };

  // Analyze voice
  const analyzeVoice = async (file) => {
    setIsAnalyzing(true);
    setAnalysisProgress(0);
    
    // Generate waveform and spectrogram
    const waveform = generateWaveform();
    const spectrogram = generateSpectrogram();
    setWaveformData(waveform);
    setSpectrogramData(spectrogram);
    
    // Simulate analysis progress
    for (let i = 0; i <= 100; i += 5) {
      setAnalysisProgress(i);
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    
    // Generate voiceprint analysis
    const voiceprint = {
      fundamentalFreq: Math.random() * 200 + 100,
      formants: [
        Math.random() * 500 + 300,
        Math.random() * 800 + 800,
        Math.random() * 1000 + 2000
      ],
      pitch: Math.random() * 100 + 80,
      jitter: Math.random() * 0.02,
      shimmer: Math.random() * 0.1,
      harmonicRatio: Math.random() * 20 + 10
    };
    
    setVoiceprintData(voiceprint);
    
    // Simulate AI clone detection
    const isCloned = Math.random() > 0.7;
    const confidence = isCloned ? Math.random() * 30 + 70 : Math.random() * 40 + 60;
    
    const result = {
      isCloned,
      confidence,
      authenticity: isCloned ? 'AI Cloned Voice' : 'Authentic Voice',
      riskLevel: confidence > 80 ? 'High' : confidence > 60 ? 'Medium' : 'Low',
      similarityScore: registeredVoiceprint ? Math.random() * 100 : null,
      detectedPatterns: isCloned ? [
        'Unnatural pitch variations',
        'Missing vocal tract resonance',
        'Artificial formant transitions'
      ] : [
        'Natural breathing patterns',
        'Consistent vocal characteristics',
        'Human-like micro-variations'
      ]
    };
    
    setAnalysisResult(result);
    setIsAnalyzing(false);
  };

  // Register voiceprint
  const registerVoiceprint = () => {
    if (voiceprintData) {
      setRegisteredVoiceprint(voiceprintData);
    }
  };

  // Handle file upload
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setAudioFile(file);
      analyzeVoice(file);
    }
  };

  // Reset analysis
  const resetAnalysis = () => {
    setAudioFile(null);
    setAnalysisResult(null);
    setVoiceprintData(null);
    setWaveformData([]);
    setSpectrogramData([]);
    setAnalysisProgress(0);
    setIsAnalyzing(false);
    setIsPlaying(false);
  };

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
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: "spring", duration: 0.5 }}
        className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 rounded-3xl p-8 max-w-6xl w-full mx-auto shadow-2xl border border-purple-500/30 relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <motion.button
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          onClick={onClose}
          className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-200 z-10"
        >
          <X className="h-6 w-6 text-white" />
        </motion.button>

        <div className="relative z-10">
          {/* Header */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-8"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-purple-500/50"
            >
              <Mic className="h-10 w-10 text-white" />
            </motion.div>
            
            <h2 className="text-4xl font-bold text-white mb-2">
              AI Audio Voiceprint Shield
            </h2>
            <p className="text-purple-300 text-lg">
              Advanced voice cloning detection with waveform analysis
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recording Controls */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="space-y-6"
            >
              {/* Recording Section */}
              <div className="backdrop-blur-xl bg-white/10 border border-purple-500/30 rounded-2xl p-6">
                <h3 className="text-xl font-semibold text-white mb-4">Voice Recording</h3>
                
                <div className="space-y-4">
                  {/* Record Button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={isRecording ? stopRecording : startRecording}
                    className={`w-full py-4 rounded-xl font-medium transition-all duration-300 flex items-center justify-center ${
                      isRecording 
                        ? 'bg-red-600 hover:bg-red-500 text-white' 
                        : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white'
                    }`}
                  >
                    {isRecording ? (
                      <>
                        <Square className="h-5 w-5 mr-2" />
                        Stop Recording
                      </>
                    ) : (
                      <>
                        <Mic className="h-5 w-5 mr-2" />
                        Start Recording
                      </>
                    )}
                  </motion.button>
                  
                  {/* Upload Button */}
                  <div>
                    <input
                      type="file"
                      accept="audio/*"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="audio-upload"
                    />
                    <motion.label
                      htmlFor="audio-upload"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="block w-full py-3 border-2 border-dashed border-purple-500/50 rounded-xl text-center cursor-pointer hover:border-purple-400 transition-colors duration-300 text-white"
                    >
                      <Upload className="h-5 w-5 mx-auto mb-2" />
                      Upload Audio File
                    </motion.label>
                  </div>
                </div>
              </div>

              {/* Registered Voiceprint */}
              <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6">
                <h4 className="text-lg font-semibold text-white mb-4">Your Voiceprint</h4>
                
                {registeredVoiceprint ? (
                  <div className="space-y-3">
                    <div className="flex items-center text-green-400">
                      <CheckCircle className="h-5 w-5 mr-2" />
                      <span>Voiceprint Registered</span>
                    </div>
                    <div className="text-sm text-gray-300 space-y-1">
                      <div>Pitch: {registeredVoiceprint.pitch.toFixed(1)} Hz</div>
                      <div>Fund. Freq: {registeredVoiceprint.fundamentalFreq.toFixed(1)} Hz</div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center">
                    <Shield className="h-12 w-12 text-gray-500 mx-auto mb-3" />
                    <p className="text-gray-400 text-sm mb-3">No voiceprint registered</p>
                    {voiceprintData && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={registerVoiceprint}
                        className="px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg text-white text-sm"
                      >
                        Register Current Voice
                      </motion.button>
                    )}
                  </div>
                )}
              </div>
            </motion.div>

            {/* Waveform Visualization */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="space-y-6"
            >
              {/* Real-time Waveform */}
              <div className="backdrop-blur-xl bg-white/10 border border-purple-500/30 rounded-2xl p-6">
                <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                  <Waves className="h-6 w-6 mr-2 text-purple-400" />
                  Audio Waveform
                </h3>
                
                <div className="h-48 bg-black/30 rounded-xl overflow-hidden relative">
                  <svg width="100%" height="100%" className="absolute inset-0">
                    {waveformData.map((point, index) => (
                      <motion.rect
                        key={index}
                        x={`${(index / waveformData.length) * 100}%`}
                        y={`${50 - point.amplitude * 40}%`}
                        width="2"
                        height={`${point.amplitude * 80}%`}
                        fill={analysisResult?.isCloned ? "#ef4444" : "#8b5cf6"}
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ delay: index * 0.01 }}
                      />
                    ))}
                  </svg>
                  
                  {isRecording && (
                    <motion.div
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <div className="text-red-400 font-semibold">RECORDING...</div>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Analysis Progress */}
              {isAnalyzing && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="backdrop-blur-xl bg-white/10 border border-purple-500/30 rounded-2xl p-6"
                >
                  <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                    <Brain className="h-6 w-6 mr-2 text-purple-400 animate-pulse" />
                    Voice Analysis
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Progress</span>
                      <span className="text-purple-400">{analysisProgress}%</span>
                    </div>
                    
                    <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-purple-500 to-indigo-600"
                        style={{ width: `${analysisProgress}%` }}
                        transition={{ duration: 0.1 }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>

            {/* Analysis Results */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="space-y-6"
            >
              {analysisResult && (
                <>
                  {/* Detection Status */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={`backdrop-blur-xl border-2 rounded-2xl p-6 ${
                      analysisResult.isCloned 
                        ? 'border-red-500/50 bg-red-500/10' 
                        : 'border-green-500/50 bg-green-500/10'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center">
                        {analysisResult.isCloned ? (
                          <AlertTriangle className="h-8 w-8 text-red-400 mr-3" />
                        ) : (
                          <Shield className="h-8 w-8 text-green-400 mr-3" />
                        )}
                        <div>
                          <h3 className="text-xl font-bold text-white">
                            {analysisResult.authenticity}
                          </h3>
                          <p className="text-sm text-gray-300">
                            {analysisResult.confidence.toFixed(1)}% Confidence
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Detection Patterns */}
                    <div className="space-y-2">
                      <h4 className="text-white font-medium">Detected Patterns:</h4>
                      {analysisResult.detectedPatterns.map((pattern, index) => (
                        <motion.div
                          key={index}
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center text-sm text-gray-300"
                        >
                          <div className={`w-2 h-2 rounded-full mr-2 ${
                            analysisResult.isCloned ? 'bg-red-400' : 'bg-green-400'
                          }`} />
                          {pattern}
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>

                  {/* Voiceprint Analysis */}
                  {voiceprintData && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6"
                    >
                      <h4 className="text-lg font-semibold text-white mb-4">Voice Characteristics</h4>
                      
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-400">Fundamental Frequency:</span>
                          <span className="text-white">{voiceprintData.fundamentalFreq.toFixed(1)} Hz</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Pitch:</span>
                          <span className="text-white">{voiceprintData.pitch.toFixed(1)} Hz</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Jitter:</span>
                          <span className="text-white">{(voiceprintData.jitter * 100).toFixed(2)}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Shimmer:</span>
                          <span className="text-white">{(voiceprintData.shimmer * 100).toFixed(2)}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Harmonic Ratio:</span>
                          <span className="text-white">{voiceprintData.harmonicRatio.toFixed(1)} dB</span>
                        </div>
                        
                        {analysisResult.similarityScore && (
                          <div className="flex justify-between pt-2 border-t border-white/10">
                            <span className="text-gray-400">Similarity to Registered:</span>
                            <span className="text-purple-400 font-medium">
                              {analysisResult.similarityScore.toFixed(1)}%
                            </span>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </>
              )}

              {/* Reset Button */}
              {(audioFile || analysisResult) && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={resetAnalysis}
                  className="w-full py-3 bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-500 hover:to-gray-600 rounded-xl text-white font-medium transition-all duration-300 flex items-center justify-center"
                >
                  <RotateCcw className="h-5 w-5 mr-2" />
                  New Analysis
                </motion.button>
              )}
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default VoiceprintShieldModule;
