import React, { createContext, useContext, useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAuth } from './AuthContext';

interface SocketContextType {
  socket: Socket | null;
  isConnected: boolean;
  notifications: Notification[];
}

interface Notification {
  id: string;
  message: string;
  type: 'bloodRequest' | 'donation' | 'system';
  timestamp: Date;
  data?: any;
}

const SocketContext = createContext<SocketContextType | undefined>(undefined);

export const useSocket = () => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error('useSocket must be used within a SocketProvider');
  }
  return context;
};

export const SocketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      const newSocket = io('http://localhost:5000');

      newSocket.on('connect', () => {
        console.log('Connected to server');
        setIsConnected(true);
        newSocket.emit('join', user.id);
      });

      newSocket.on('disconnect', () => {
        console.log('Disconnected from server');
        setIsConnected(false);
      });

      // Handle blood request alerts
      newSocket.on('bloodRequestAlert', (data) => {
        const notification: Notification = {
          id: Date.now().toString(),
          message: data.message,
          type: 'bloodRequest',
          timestamp: new Date(),
          data: data
        };
        setNotifications(prev => [notification, ...prev]);
      });

      // Handle donation updates
      newSocket.on('donationUpdate', (data) => {
        const notification: Notification = {
          id: Date.now().toString(),
          message: data.message,
          type: 'donation',
          timestamp: new Date(),
          data: data
        };
        setNotifications(prev => [notification, ...prev]);
      });

      // Handle dashboard updates
      newSocket.on('dashboardUpdate', (data) => {
        // Emit custom event for dashboard components to listen to
        window.dispatchEvent(new CustomEvent('dashboardUpdate', { detail: data }));
      });

      setSocket(newSocket);

      return () => {
        newSocket.close();
      };
    }
  }, [user]);

  const value = {
    socket,
    isConnected,
    notifications
  };

  return (
    <SocketContext.Provider value={value}>
      {children}
    </SocketContext.Provider>
  );
};