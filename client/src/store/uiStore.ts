import { create } from 'zustand';

interface Notification {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
  timestamp: number;
}

interface UIState {
  theme: 'dark' | 'light';
  sidebarOpen: boolean;
  notifications: Notification[];
  toggleTheme: () => void;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  addNotification: (type: Notification['type'], message: string) => void;
  removeNotification: (id: string) => void;
}

export const useUIStore = create<UIState>()((set) => ({
  theme: 'dark',
  sidebarOpen: false,
  notifications: [],

  toggleTheme: () => set((s) => ({ theme: s.theme === 'dark' ? 'light' : 'dark' })),

  setSidebarOpen: (open) => set({ sidebarOpen: open }),

  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),

  addNotification: (type, message) => {
    const id = Math.random().toString(36).slice(2);
    set((s) => ({
      notifications: [...s.notifications, { id, type, message, timestamp: Date.now() }],
    }));
    // Auto-remove after 5 seconds
    setTimeout(() => {
      set((s) => ({ notifications: s.notifications.filter((n) => n.id !== id) }));
    }, 5000);
  },

  removeNotification: (id) =>
    set((s) => ({ notifications: s.notifications.filter((n) => n.id !== id) })),
}));
