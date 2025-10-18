import React from 'react';
import { exportToCSV, importFromCSV } from '../services/localStorage';

interface DataManagerProps {
  onDataImported: () => void;
}

export const DataManager: React.FC<DataManagerProps> = ({ onDataImported }) => {
  const [showManager, setShowManager] = React.useState(false);

  const handleExport = () => {
    const csvData = exportToCSV();
    const blob = new Blob([csvData], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nelito-tasks-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const csvData = e.target?.result as string;
        const success = importFromCSV(csvData);
        if (success) {
          alert('Datos importados correctamente');
          onDataImported();
        } else {
          alert('Error al importar los datos');
        }
      };
      reader.readAsText(file);
    }
  };

  if (!showManager) {
    return (
      <button
        onClick={() => setShowManager(true)}
        style={{
          position: 'fixed',
          top: 20,
          right: 20,
          background: '#0070f3',
          color: '#fff',
          border: 'none',
          borderRadius: 8,
          padding: '8px 12px',
          cursor: 'pointer',
          fontSize: 14,
          fontWeight: 600,
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
          zIndex: 1000
        }}
      >
        💾 Datos
      </button>
    );
  }

  return (
    <div style={{
      position: 'fixed',
      top: 20,
      right: 20,
      background: '#fff',
      border: '1px solid #e1e8ed',
      borderRadius: 12,
      padding: 16,
      boxShadow: '0 4px 24px rgba(0, 0, 0, 0.15)',
      zIndex: 1000,
      minWidth: 250
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12
      }}>
        <h4 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>Gestión de Datos</h4>
        <button
          onClick={() => setShowManager(false)}
          style={{
            background: 'none',
            border: 'none',
            fontSize: 18,
            cursor: 'pointer',
            color: '#666'
          }}
        >
          ✕
        </button>
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <button
          onClick={handleExport}
          style={{
            background: '#28a745',
            color: '#fff',
            border: 'none',
            borderRadius: 6,
            padding: '8px 12px',
            cursor: 'pointer',
            fontSize: 14,
            fontWeight: 600
          }}
        >
          📥 Exportar CSV
        </button>
        
        <label style={{
          background: '#17a2b8',
          color: '#fff',
          border: 'none',
          borderRadius: 6,
          padding: '8px 12px',
          cursor: 'pointer',
          fontSize: 14,
          fontWeight: 600,
          textAlign: 'center',
          display: 'block'
        }}>
          📤 Importar CSV
          <input
            type="file"
            accept=".csv"
            onChange={handleImport}
            style={{ display: 'none' }}
          />
        </label>
        
        <div style={{
          fontSize: 12,
          color: '#666',
          marginTop: 8,
          padding: 8,
          background: '#f8f9fa',
          borderRadius: 4
        }}>
          <strong>Nota:</strong> Los datos se guardan en tu navegador. 
          Exporta regularmente para hacer backup.
        </div>
      </div>
    </div>
  );
};
