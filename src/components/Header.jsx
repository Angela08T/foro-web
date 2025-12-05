import ThemeToggle from './ThemeToggle';
import { useThemeStore } from '../store/themeStore';

const Header = () => {
  const { isDarkMode } = useThemeStore();

  return (
    <header className="glass-effect border-b border-white/10 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Navegación y fecha */}
        <div className="flex items-center gap-4">
          <nav className="flex items-center gap-2 text-sm">
            <span className="text-[#68B2A0] hover:text-[#5A9D8C] cursor-pointer transition font-medium">
              HOME
            </span>
            <span className={isDarkMode ? 'text-[#CDE0C9]/50' : 'text-[#2C6975]/50'}>/</span>
            <span className={isDarkMode ? 'text-[#E0ECDE]' : 'text-[#1a2f3a]'}>04 DIC</span>
          </nav>
        </div>

        {/* Barra de búsqueda */}
        <div className="flex-1 max-w-md mx-8">
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar..."
              className={`w-full glass-effect px-4 py-2.5 pl-10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#68B2A0]/50 transition ${
                isDarkMode
                  ? 'text-[#E0ECDE] placeholder-[#CDE0C9]/40'
                  : 'text-[#1a2f3a] placeholder-[#2C6975]/50'
              }`}
            />
            <svg
              className={`w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 ${
                isDarkMode ? 'text-[#CDE0C9]/50' : 'text-[#2C6975]/60'
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>

        {/* Iconos de usuario y tema */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button className="w-10 h-10 glass-effect rounded-full flex items-center justify-center hover:bg-[#68B2A0]/20 transition">
            <svg className={`w-5 h-5 ${isDarkMode ? 'text-[#CDE0C9]' : 'text-[#2C6975]'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </button>
          <button className="w-10 h-10 glass-effect rounded-full flex items-center justify-center hover:bg-[#68B2A0]/20 transition">
            <svg className={`w-5 h-5 ${isDarkMode ? 'text-[#CDE0C9]' : 'text-[#2C6975]'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
