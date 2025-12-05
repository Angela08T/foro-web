import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useUIStore = create(
  persist(
    (set) => ({
      isRightSidebarVisible: true,
      viewMode: 'tarjetas', // 'tarjetas' o 'compacto'
      toggleRightSidebar: () => set((state) => ({ isRightSidebarVisible: !state.isRightSidebarVisible })),
      setViewMode: (mode) => set({ viewMode: mode }),
    }),
    {
      name: 'ui-storage',
    }
  )
);
