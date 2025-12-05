import { useState } from 'react';
import { useThemeStore } from '../store/themeStore';

const Sidebar = () => {
  const [activeCategory, setActiveCategory] = useState('Foro General');
  const { isDarkMode } = useThemeStore();

  const categories = [
    { id: 1, name: 'Foro General', color: 'bg-[#68B2A0]' },
    { id: 2, name: 'Incidencias Técnicas', color: 'bg-[#2C6975]' },
    { id: 3, name: 'Soporte', color: 'bg-[#CDE0C9]' },
    { id: 4, name: 'Administrativo', color: 'bg-[#E0ECDE]' },
  ];

  return (
    <aside className="w-64 h-screen glass-effect border-r border-white/10 p-4 flex flex-col">
      {/* Logo / Título */}
      <div className="mb-8 px-2">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-[#68B2A0] to-[#2C6975] bg-clip-text text-transparent">
          Foro Web
        </h2>
        <p className={`text-sm mt-1 ${isDarkMode ? 'text-[#CDE0C9]' : 'text-[#2C6975]'}`}>
          Sistema de Incidencias
        </p>
      </div>

      {/* Categorías */}
      <nav className="flex-1 space-y-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.name)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
              activeCategory === category.name
                ? 'bg-[#68B2A0]/20 border border-[#68B2A0]/40 shadow-neon-teal'
                : 'hover:bg-[#68B2A0]/10'
            }`}
          >
            <div className={`w-3 h-3 rounded-full ${category.color}`}></div>
            <span className={`text-sm font-medium ${isDarkMode ? 'text-[#E0ECDE]' : 'text-[#1a2f3a]'}`}>
              {category.name}
            </span>
          </button>
        ))}
      </nav>

      {/* Botón Nueva Incidencia */}
      <button className="w-full btn-primary mt-4">
        + Nueva Incidencia
      </button>
    </aside>
  );
};

export default Sidebar;
