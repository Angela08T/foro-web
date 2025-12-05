import { useState } from 'react';
import { useThemeStore } from '../store/themeStore';
import { useUIStore } from '../store/uiStore';

const FilterBar = () => {
  const [activeFilter, setActiveFilter] = useState('prioridad');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const { isDarkMode } = useThemeStore();
  const { viewMode, setViewMode } = useUIStore();

  return (
    <div className="flex items-center gap-4 mb-6">
      {/* Filtros */}
      <button
        onClick={() => setActiveFilter('prioridad')}
        className={`px-6 py-2.5 rounded-xl font-medium transition-all duration-300 ${
          activeFilter === 'prioridad'
            ? 'bg-[#68B2A0]/30 border border-[#68B2A0]/40' + (isDarkMode ? ' text-[#CDE0C9]' : ' text-[#1a2f3a]')
            : 'glass-effect hover:bg-[#68B2A0]/10' + (isDarkMode ? ' text-[#E0ECDE]' : ' text-[#1a2f3a]')
        }`}
      >
        Por prioridad
      </button>
      <button
        onClick={() => setActiveFilter('jurisdiccion')}
        className={`px-6 py-2.5 rounded-xl font-medium transition-all duration-300 ${
          activeFilter === 'jurisdiccion'
            ? 'bg-[#68B2A0]/30 border border-[#68B2A0]/40' + (isDarkMode ? ' text-[#CDE0C9]' : ' text-[#1a2f3a]')
            : 'glass-effect hover:bg-[#68B2A0]/10' + (isDarkMode ? ' text-[#E0ECDE]' : ' text-[#1a2f3a]')
        }`}
      >
        Por Juridicción
      </button>

      {/* Botón de vista con dropdown */}
      <div className="ml-auto relative">
        <button
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="glass-effect px-6 py-2.5 rounded-xl hover:bg-[#68B2A0]/20 transition"
        >
          <svg className={`w-5 h-5 ${isDarkMode ? 'text-[#CDE0C9]' : 'text-[#2C6975]'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
          </svg>
        </button>

        {/* Dropdown menu */}
        {isDropdownOpen && (
          <div className="absolute right-0 mt-2 w-40 glass-card shadow-lg rounded-xl overflow-hidden z-50">
            <button
              onClick={() => {
                setViewMode('tarjetas');
                setIsDropdownOpen(false);
              }}
              className={`w-full px-4 py-3 text-left hover:bg-[#68B2A0]/20 transition ${
                viewMode === 'tarjetas' ? 'bg-[#68B2A0]/30' : ''
              }`}
            >
              <span className={`text-sm font-medium ${isDarkMode ? 'text-[#E0ECDE]' : 'text-[#1a2f3a]'}`}>
                Tarjetas
              </span>
            </button>
            <button
              onClick={() => {
                setViewMode('compacto');
                setIsDropdownOpen(false);
              }}
              className={`w-full px-4 py-3 text-left hover:bg-[#68B2A0]/20 transition ${
                viewMode === 'compacto' ? 'bg-[#68B2A0]/30' : ''
              }`}
            >
              <span className={`text-sm font-medium ${isDarkMode ? 'text-[#E0ECDE]' : 'text-[#1a2f3a]'}`}>
                Compacto
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FilterBar;
