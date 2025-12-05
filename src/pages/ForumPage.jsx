import { useState } from 'react';
import Header from '../components/Header';
import FilterBar from '../components/FilterBar';
import IncidentCard from '../components/IncidentCard';
import { mockIncidents } from '../data/mockIncidents';
import { useUIStore } from '../store/uiStore';

const ForumPage = () => {
  const [incidents] = useState(mockIncidents);
  const { viewMode } = useUIStore();

  return (
    <div className="flex-1 flex flex-col h-screen overflow-hidden">
      <Header />

      <main className="flex-1 overflow-y-auto p-6">
        <div className="max-w-7xl mx-auto">
          {/* Filtros */}
          <FilterBar />

          {/* Lista de incidencias */}
          <div className="space-y-4">
            {incidents.map((incident) => (
              <IncidentCard key={incident.id} incident={incident} viewMode={viewMode} />
            ))}
          </div>

          {/* Estado vacío si no hay incidencias */}
          {incidents.length === 0 && (
            <div className="glass-card p-12 text-center">
              <div className="w-16 h-16 glass-effect rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-300 mb-2">No hay incidencias</h3>
              <p className="text-gray-500">Crea una nueva incidencia para comenzar</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ForumPage;
