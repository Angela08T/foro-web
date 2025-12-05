import { useThemeStore } from '../store/themeStore';

const IncidentCard = ({ incident, viewMode = 'tarjetas' }) => {
  const { isDarkMode } = useThemeStore();

  const priorityColors = {
    alta: 'bg-[#2C6975]',
    media: 'bg-[#68B2A0]',
    baja: 'bg-[#CDE0C9]',
  };

  const statusColors = {
    abierto: isDarkMode ? 'text-[#68B2A0]' : 'text-[#2C6975]',
    'en proceso': isDarkMode ? 'text-[#CDE0C9]' : 'text-[#68B2A0]',
    resuelto: isDarkMode ? 'text-[#E0ECDE]' : 'text-[#5A9D8C]',
    cerrado: isDarkMode ? 'text-gray-400' : 'text-gray-500',
  };

  // Vista compacta estilo Reddit
  if (viewMode === 'compacto') {
    return (
      <div className="glass-card hover:shadow-glass-lg transition-all duration-300 cursor-pointer group">
        <div className="p-5">
          {/* Header con indicador y título */}
          <div className="flex items-start gap-3 mb-3">
            <span className={`w-2 h-2 rounded-full flex-shrink-0 mt-2 ${priorityColors[incident.prioridad]}`}></span>
            <div className="flex-1 min-w-0">
              <h3 className={`text-base font-semibold group-hover:text-[#68B2A0] transition mb-2 ${
                isDarkMode ? 'text-[#E0ECDE]' : 'text-[#1a2f3a]'
              }`}>
                {incident.titulo}
              </h3>
              <p className={`text-sm line-clamp-2 mb-3 ${isDarkMode ? 'text-[#CDE0C9]/70' : 'text-[#2C6975]/80'}`}>
                {incident.descripcion}
              </p>
            </div>
          </div>

          {/* Footer con metadata */}
          <div className="flex items-center justify-between text-xs pl-5">
            <div className="flex items-center gap-3">
              <span className={`${isDarkMode ? 'text-[#CDE0C9]/60' : 'text-[#2C6975]/70'}`}>
                ID: <span className="font-medium">#{incident.id}</span>
              </span>
              <span className={`font-medium ${statusColors[incident.estado]}`}>
                {incident.estado}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className={isDarkMode ? 'text-[#CDE0C9]/50' : 'text-[#2C6975]/60'}>
                {incident.fecha}
              </span>
              {incident.avatares && (
                <div className="flex -space-x-1.5">
                  {incident.avatares.map((avatar, idx) => (
                    <div
                      key={idx}
                      className={`w-5 h-5 rounded-full bg-[#68B2A0]/20 border border-[#68B2A0]/40 flex items-center justify-center text-[10px] ${
                        isDarkMode ? 'text-[#E0ECDE]' : 'text-[#1a2f3a]'
                      }`}
                    >
                      {avatar}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Tags */}
          {incident.tags && (
            <div className="flex gap-2 mt-3 pl-5">
              {incident.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className={`px-2.5 py-0.5 text-[11px] font-medium glass-effect rounded-md ${
                    isDarkMode ? 'text-[#CDE0C9]' : 'text-[#2C6975]'
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Vista de tarjetas (por defecto)
  return (
    <div className="glass-card p-6 hover:shadow-glass-lg transition-all duration-300 cursor-pointer group">
      {/* Header de la tarjeta */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className={`w-2 h-2 rounded-full ${priorityColors[incident.prioridad]}`}></span>
            <h3 className={`text-lg font-semibold group-hover:text-[#68B2A0] transition ${
              isDarkMode ? 'text-[#E0ECDE]' : 'text-[#1a2f3a]'
            }`}>
              {incident.titulo}
            </h3>
          </div>
          <p className={`text-sm line-clamp-2 ${isDarkMode ? 'text-[#CDE0C9]/70' : 'text-[#2C6975]/80'}`}>
            {incident.descripcion}
          </p>
        </div>
      </div>

      {/* Información adicional */}
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-4">
          <span className={isDarkMode ? 'text-[#CDE0C9]/70' : 'text-[#2C6975]/70'}>
            <span className={isDarkMode ? 'text-[#CDE0C9]/50' : 'text-[#2C6975]/50'}>ID:</span> #{incident.id}
          </span>
          <span className={`font-medium ${statusColors[incident.estado]}`}>
            {incident.estado}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className={isDarkMode ? 'text-[#CDE0C9]/60' : 'text-[#2C6975]/60'}>{incident.fecha}</span>
          {incident.avatares && (
            <div className="flex -space-x-2">
              {incident.avatares.map((avatar, idx) => (
                <div
                  key={idx}
                  className={`w-6 h-6 rounded-full bg-[#68B2A0]/20 border-2 border-[#68B2A0]/40 flex items-center justify-center text-xs ${
                    isDarkMode ? 'text-[#E0ECDE]' : 'text-[#1a2f3a]'
                  }`}
                >
                  {avatar}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Tags o categorías */}
      {incident.tags && (
        <div className="flex gap-2 mt-4">
          {incident.tags.map((tag, idx) => (
            <span
              key={idx}
              className={`px-3 py-1 text-xs glass-effect rounded-lg ${
                isDarkMode ? 'text-[#CDE0C9]' : 'text-[#2C6975]'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default IncidentCard;
