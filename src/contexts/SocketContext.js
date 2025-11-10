import React, { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from './MockAuthContext';
import toast from 'react-hot-toast';

const SocketContext = createContext();

export const useSocket = () => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error('useSocket must be used within a SocketProvider');
  }
  return context;
};

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [connected, setConnected] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const { user, isAuthenticated } = useAuth();

  const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:8000';

  useEffect(() => {
    if (isAuthenticated && user) {
      // Mock WebSocket connection for frontend demo
      console.log('Mock WebSocket: Connected to demo mode');
      setConnected(true);
      
      // Mock socket object
      const mockSocket = {
        emit: (event, data) => {
          console.log('Mock WebSocket emit:', event, data);
        },
        on: () => {},
        off: () => {
          console.log('Mock WebSocket off: Event listener removed');
        },
        close: () => {
          console.log('Mock WebSocket: Disconnected');
          setConnected(false);
        }
      };
      
      setSocket(mockSocket);
      
      // Show demo mode notification
      toast.success('Demo mode: WebSocket simulation active', { duration: 3000 });

      return () => {
        setSocket(null);
        setConnected(false);
      };
    } else {
      setSocket(null);
      setConnected(false);
    }
  }, [isAuthenticated, user]);

  const emitDetectionStart = (analysisId, fileType) => {
    if (socket && connected) {
      socket.emit('start_detection', {
        analysis_id: analysisId,
        file_type: fileType,
      });
    }
  };

  const emitJoinRoom = (roomName) => {
    if (socket && connected) {
      socket.emit('join_room', { room: roomName });
    }
  };

  const emitLeaveRoom = (roomName) => {
    if (socket && connected) {
      socket.emit('leave_room', { room: roomName });
    }
  };

  const emitCommunityMessage = (message, room = 'general') => {
    if (socket && connected) {
      socket.emit('community_message', {
        message,
        room,
        timestamp: new Date().toISOString(),
      });
    }
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const value = {
    socket,
    connected,
    notifications,
    emitDetectionStart,
    emitJoinRoom,
    emitLeaveRoom,
    emitCommunityMessage,
    clearNotifications,
  };

  return (
    <SocketContext.Provider value={value}>
      {children}
    </SocketContext.Provider>
  );
};
