import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageSquare, 
  Send, 
  Users, 
  Hash, 
  Search,
  Filter,
  MoreVertical,
  Shield,
  AlertTriangle,
  Heart,
  Reply,
  Flag,
  Pin,
  Clock
} from 'lucide-react';
import { useSocket } from '../contexts/SocketContext';
import { useAuth } from '../contexts/MockAuthContext';
import toast from 'react-hot-toast';

const CommunityPage = () => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [activeRoom, setActiveRoom] = useState('general');
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const messagesEndRef = useRef(null);
  
  const { socket, emitJoinRoom, emitLeaveRoom, emitCommunityMessage } = useSocket();
  const { user } = useAuth();

  const rooms = [
    { id: 'general', name: 'General Discussion', icon: MessageSquare, description: 'General chat about AI detection' },
    { id: 'help', name: 'Help & Support', icon: Shield, description: 'Get help from the community' },
    { id: 'alerts', name: 'Threat Alerts', icon: AlertTriangle, description: 'Latest AI threat discussions' },
    { id: 'research', name: 'Research & Tech', icon: Hash, description: 'Technical discussions and research' }
  ];

  // Mock messages for demo
  const mockMessages = [
    {
      id: 1,
      user_name: 'Sarah Chen',
      user_avatar: 'SC',
      message: 'Just detected my first deepfake video! The facial inconsistencies were subtle but TrueLens caught them.',
      timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
      room: 'general',
      likes: 12,
      replies: 3
    },
    {
      id: 2,
      user_name: 'Mike Rodriguez',
      user_avatar: 'MR',
      message: 'Has anyone noticed an increase in AI-generated voice scams lately? My elderly neighbor almost fell for one.',
      timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
      room: 'alerts',
      likes: 8,
      replies: 7,
      pinned: true
    },
    {
      id: 3,
      user_name: 'Dr. Emily Watson',
      user_avatar: 'EW',
      message: 'The new EfficientNet model shows promising results. Accuracy improved by 2.3% on the latest dataset.',
      timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
      room: 'research',
      likes: 25,
      replies: 12,
      verified: true
    },
    {
      id: 4,
      user_name: 'Alex Kim',
      user_avatar: 'AK',
      message: 'Quick tip: Always check the metadata first! Many AI-generated images have telltale signs in the EXIF data.',
      timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
      room: 'help',
      likes: 18,
      replies: 5
    }
  ];

  useEffect(() => {
    setMessages(mockMessages.filter(msg => msg.room === activeRoom));
    scrollToBottom();
  }, [activeRoom]);

  useEffect(() => {
    if (socket) {
      socket.on('community_message', (message) => {
        if (message.room === activeRoom) {
          setMessages(prev => [...prev, message]);
          scrollToBottom();
        }
      });

      socket.on('user_joined', (data) => {
        setOnlineUsers(prev => [...prev, data.user]);
      });

      socket.on('user_left', (data) => {
        setOnlineUsers(prev => prev.filter(u => u.id !== data.user.id));
      });

      return () => {
        socket.off('community_message');
        socket.off('user_joined');
        socket.off('user_left');
      };
    }
  }, [socket, activeRoom]);

  useEffect(() => {
    // Join the active room
    emitJoinRoom(activeRoom);
    
    return () => {
      // Leave the room when component unmounts or room changes
      emitLeaveRoom(activeRoom);
    };
  }, [activeRoom, emitJoinRoom, emitLeaveRoom]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    
    if (!newMessage.trim()) return;

    const message = {
      id: Date.now(),
      user_name: user?.name || 'Anonymous',
      user_avatar: user?.name?.charAt(0).toUpperCase() || 'A',
      message: newMessage,
      timestamp: new Date().toISOString(),
      room: activeRoom,
      likes: 0,
      replies: 0
    };

    // Add to local messages immediately
    setMessages(prev => [...prev, message]);
    
    // Emit to socket
    emitCommunityMessage(newMessage, activeRoom);
    
    setNewMessage('');
    scrollToBottom();
  };

  const handleRoomChange = (roomId) => {
    emitLeaveRoom(activeRoom);
    setActiveRoom(roomId);
    emitJoinRoom(roomId);
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now - date;
    
    if (diff < 60000) return 'Just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    return date.toLocaleDateString();
  };

  const filteredMessages = messages.filter(message =>
    message.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
    message.user_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold gradient-text mb-4"
          >
            Community Hub
          </motion.h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Connect with fellow users, share experiences, and get help from the TrueLens community
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Rooms */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="glass-card p-6 mb-6">
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center">
                <Hash className="h-5 w-5 mr-2" />
                Rooms
              </h2>
              
              <div className="space-y-2">
                {rooms.map((room) => (
                  <button
                    key={room.id}
                    onClick={() => handleRoomChange(room.id)}
                    className={`w-full text-left p-3 rounded-lg transition-all duration-200 ${
                      activeRoom === room.id
                        ? 'bg-primary-600 text-white'
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <room.icon className="h-5 w-5" />
                      <div>
                        <div className="font-medium">{room.name}</div>
                        <div className="text-xs opacity-75">{room.description}</div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Online Users */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <Users className="h-5 w-5 mr-2" />
                Online ({onlineUsers.length + 1})
              </h3>
              
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                    {user?.name?.charAt(0).toUpperCase() || 'Y'}
                  </div>
                  <span className="text-white text-sm">You</span>
                </div>
                
                {onlineUsers.map((onlineUser, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-sm">
                      {onlineUser.name?.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-gray-400 text-sm">{onlineUser.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Main Chat Area */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-3"
          >
            <div className="glass-card h-[600px] flex flex-col">
              {/* Chat Header */}
              <div className="p-4 border-b border-white/10">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      #{rooms.find(r => r.id === activeRoom)?.name}
                    </h3>
                    <p className="text-gray-400 text-sm">
                      {rooms.find(r => r.id === activeRoom)?.description}
                    </p>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search messages..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-9 pr-4 py-2 glass-card border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 text-sm"
                      />
                    </div>
                    
                    <button className="p-2 text-gray-400 hover:text-white transition-colors duration-200">
                      <MoreVertical className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                <AnimatePresence>
                  {filteredMessages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className={`flex space-x-3 ${message.pinned ? 'bg-yellow-500/10 p-3 rounded-lg' : ''}`}
                    >
                      <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white font-medium">
                        {message.user_avatar}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="font-medium text-white">{message.user_name}</span>
                          {message.verified && (
                            <Shield className="h-4 w-4 text-blue-400" />
                          )}
                          {message.pinned && (
                            <Pin className="h-4 w-4 text-yellow-400" />
                          )}
                          <span className="text-gray-400 text-xs flex items-center">
                            <Clock className="h-3 w-3 mr-1" />
                            {formatTime(message.timestamp)}
                          </span>
                        </div>
                        
                        <p className="text-gray-300 mb-2">{message.message}</p>
                        
                        <div className="flex items-center space-x-4 text-sm">
                          <button className="flex items-center space-x-1 text-gray-400 hover:text-red-400 transition-colors duration-200">
                            <Heart className="h-4 w-4" />
                            <span>{message.likes}</span>
                          </button>
                          
                          <button className="flex items-center space-x-1 text-gray-400 hover:text-primary-400 transition-colors duration-200">
                            <Reply className="h-4 w-4" />
                            <span>{message.replies}</span>
                          </button>
                          
                          <button className="text-gray-400 hover:text-yellow-400 transition-colors duration-200">
                            <Flag className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
                <div ref={messagesEndRef} />
              </div>

              {/* Message Input */}
              <form onSubmit={handleSendMessage} className="p-4 border-t border-white/10">
                <div className="flex space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white font-medium">
                    {user?.name?.charAt(0).toUpperCase() || 'Y'}
                  </div>
                  
                  <div className="flex-1 flex space-x-2">
                    <input
                      type="text"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder={`Message #${rooms.find(r => r.id === activeRoom)?.name}...`}
                      className="flex-1 px-4 py-3 glass-card border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary-500"
                    />
                    
                    <motion.button
                      type="submit"
                      disabled={!newMessage.trim()}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-3 glass-button disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Send className="h-5 w-5" />
                    </motion.button>
                  </div>
                </div>
                
                <div className="mt-2 text-xs text-gray-500">
                  Be respectful and follow our community guidelines. 
                  <button className="text-primary-400 hover:text-primary-300 ml-1">
                    Learn more
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CommunityPage;
