import { useThemeStore } from '../store/themeStore';

const ThemeToggle = () => {
  const { isDarkMode, toggleTheme } = useThemeStore();

  return (
    <button
      onClick={toggleTheme}
      className="relative w-20 h-10 rounded-full transition-all duration-500 ease-in-out overflow-hidden"
      style={{
        background: isDarkMode
          ? 'linear-gradient(135deg, #4a1f6b 0%, #2d1b4e 100%)'
          : 'linear-gradient(135deg, #87CEEB 0%, #E0F6FF 100%)',
      }}
    >
      {/* Círculo deslizante */}
      <div
        className={`absolute top-1 w-8 h-8 rounded-full transition-all duration-500 ease-in-out ${
          isDarkMode ? 'left-1' : 'left-11'
        }`}
        style={{
          background: isDarkMode
            ? 'linear-gradient(135deg, #1a1a2e 0%, #0f0f1e 100%)'
            : 'linear-gradient(135deg, #FFF8DC 0%, #FFFACD 100%)',
          boxShadow: isDarkMode
            ? '0 0 10px rgba(104, 178, 160, 0.5)'
            : '0 0 15px rgba(255, 223, 0, 0.6)',
        }}
      />

      {/* Decoración del fondo - Nubes para modo claro */}
      {!isDarkMode && (
        <div className="absolute inset-0 flex items-center justify-start pl-2">
          <div className="relative">
            {/* Nube pequeña */}
            <div
              className="absolute w-3 h-2 rounded-full opacity-40"
              style={{ background: 'white', left: '2px', top: '8px' }}
            />
            <div
              className="absolute w-4 h-2 rounded-full opacity-30"
              style={{ background: 'white', left: '6px', top: '12px' }}
            />
          </div>
        </div>
      )}

      {/* Decoración del fondo - Estrellas para modo oscuro */}
      {isDarkMode && (
        <div className="absolute inset-0 flex items-center justify-end pr-3">
          <div className="relative">
            {/* Estrellas */}
            <div className="absolute w-1 h-1 rounded-full bg-[#68B2A0]" style={{ right: '8px', top: '6px' }} />
            <div className="absolute w-1 h-1 rounded-full bg-[#CDE0C9]" style={{ right: '14px', top: '10px' }} />
            <div className="absolute w-0.5 h-0.5 rounded-full bg-[#E0ECDE]" style={{ right: '10px', top: '14px' }} />
            <div className="absolute w-1 h-1 rounded-full bg-[#68B2A0]" style={{ right: '16px', top: '4px' }} />
          </div>
        </div>
      )}
    </button>
  );
};

export default ThemeToggle;
