import { useThemeStore } from '../store/themeStore';
import { useUIStore } from '../store/uiStore';

const RightSidebar = () => {
  const { isDarkMode } = useThemeStore();
  const { isRightSidebarVisible, toggleRightSidebar } = useUIStore();

  const quickActions = [
    { id: 1, label: 'Ver estadísticas', icon: '📊' },
    { id: 2, label: 'Exportar reporte', icon: '📄' },
    { id: 3, label: 'Configuración', icon: '⚙️' },
    { id: 4, label: 'Ayuda', icon: '❓' },
  ];

  return (
    <aside className={`${isRightSidebarVisible ? 'w-72' : 'w-12'} h-screen glass-effect border-l border-white/10 flex flex-col transition-all duration-300 relative`}>
      {/* Botón toggle - siempre visible */}
      <div className={`flex ${isRightSidebarVisible ? 'justify-end' : 'justify-center'} p-3 border-b border-white/10`}>
        <button
          onClick={toggleRightSidebar}
          className="glass-effect p-2 rounded-lg hover:bg-[#68B2A0]/20 transition"
          title={isRightSidebarVisible ? 'Ocultar panel' : 'Mostrar panel'}
        >
          <svg
            className={`w-5 h-5 transition-transform duration-300 ${isRightSidebarVisible ? 'rotate-0' : 'rotate-180'} ${isDarkMode ? 'text-[#CDE0C9]' : 'text-[#2C6975]'}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Contenido del sidebar */}
      {isRightSidebarVisible && (
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
          {/* Acciones rápidas */}
      <div className="glass-card p-4">
        <h3 className={`text-sm font-semibold mb-4 ${isDarkMode ? 'text-[#E0ECDE]' : 'text-[#1a2f3a]'}`}>
          Acciones Rápidas
        </h3>
        <div className="space-y-2">
          {quickActions.map((action) => (
            <button
              key={action.id}
              className="w-full flex items-center gap-3 px-4 py-3 glass-effect hover:bg-[#68B2A0]/20 rounded-xl transition text-left"
            >
              <span className="text-xl">{action.icon}</span>
              <span className={`text-sm ${isDarkMode ? 'text-[#E0ECDE]' : 'text-[#1a2f3a]'}`}>
                {action.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Estadísticas */}
      <div className="glass-card p-4">
        <h3 className={`text-sm font-semibold mb-4 ${isDarkMode ? 'text-[#E0ECDE]' : 'text-[#1a2f3a]'}`}>
          Estadísticas
        </h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className={`text-sm ${isDarkMode ? 'text-[#CDE0C9]/70' : 'text-[#2C6975]/80'}`}>Total</span>
            <span className="text-lg font-bold text-[#68B2A0]">124</span>
          </div>
          <div className="flex justify-between items-center">
            <span className={`text-sm ${isDarkMode ? 'text-[#CDE0C9]/70' : 'text-[#2C6975]/80'}`}>Abiertas</span>
            <span className={`text-lg font-bold ${isDarkMode ? 'text-[#CDE0C9]' : 'text-[#5A9D8C]'}`}>45</span>
          </div>
          <div className="flex justify-between items-center">
            <span className={`text-sm ${isDarkMode ? 'text-[#CDE0C9]/70' : 'text-[#2C6975]/80'}`}>En proceso</span>
            <span className="text-lg font-bold text-[#2C6975]">32</span>
          </div>
          <div className="flex justify-between items-center">
            <span className={`text-sm ${isDarkMode ? 'text-[#CDE0C9]/70' : 'text-[#2C6975]/80'}`}>Resueltas</span>
            <span className={`text-lg font-bold ${isDarkMode ? 'text-[#E0ECDE]' : 'text-[#1a2f3a]'}`}>47</span>
          </div>
        </div>
      </div>

      {/* Actividad reciente */}
      <div className="glass-card p-4 flex-1">
        <h3 className={`text-sm font-semibold mb-4 ${isDarkMode ? 'text-[#E0ECDE]' : 'text-[#1a2f3a]'}`}>
          Actividad Reciente
        </h3>
        <div className="space-y-3 text-sm">
          <div className="flex gap-3">
            <div className="w-2 h-2 rounded-full bg-[#68B2A0] mt-1.5"></div>
            <div>
              <p className={isDarkMode ? 'text-[#E0ECDE]' : 'text-[#1a2f3a]'}>
                Nueva incidencia creada
              </p>
              <p className={`text-xs ${isDarkMode ? 'text-[#CDE0C9]/50' : 'text-[#2C6975]/60'}`}>
                Hace 5 minutos
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className={`w-2 h-2 rounded-full mt-1.5 ${isDarkMode ? 'bg-[#E0ECDE]' : 'bg-[#5A9D8C]'}`}></div>
            <div>
              <p className={isDarkMode ? 'text-[#E0ECDE]' : 'text-[#1a2f3a]'}>
                Incidencia #1001 resuelta
              </p>
              <p className={`text-xs ${isDarkMode ? 'text-[#CDE0C9]/50' : 'text-[#2C6975]/60'}`}>
                Hace 1 hora
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="w-2 h-2 rounded-full bg-[#CDE0C9] mt-1.5"></div>
            <div>
              <p className={isDarkMode ? 'text-[#E0ECDE]' : 'text-[#1a2f3a]'}>
                Comentario agregado
              </p>
              <p className={`text-xs ${isDarkMode ? 'text-[#CDE0C9]/50' : 'text-[#2C6975]/60'}`}>
                Hace 2 horas
              </p>
            </div>
          </div>
        </div>
      </div>
        </div>
      )}
    </aside>
  );
};

export default RightSidebar;
