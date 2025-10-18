import React from 'react';

export interface Task {
  id: string;
  name: string;
  color: string;
  active: boolean;
  intervals: { start: string; end?: string }[];
}

interface TaskBarProps {
  tasks: Task[];
  onCreate: (name: string, color: string) => void;
  onActivate: (id: string) => void;
  onDelete: (id: string) => void;
  onColorChange: (id: string, color: string) => void;
}

const COLOR_OPTIONS = [
  { name: 'Rojo', value: '#FF5733' },
  { name: 'Verde', value: '#228B22' },
  { name: 'Azul', value: '#3357FF' },
  { name: 'Naranja', value: '#FF8C00' },
  { name: 'Rosa', value: '#FF33F3' },
  { name: 'Morado', value: '#8B00FF' },
];


export const TaskBar: React.FC<TaskBarProps> = ({ tasks, onCreate, onActivate, onDelete, onColorChange }) => {
  const [newName, setNewName] = React.useState('');
  const [newColor, setNewColor] = React.useState(COLOR_OPTIONS[0].value);

  return (
  <div style={{ width: '100%', maxWidth: 400, display: 'flex', flexDirection: 'column', gap: 16, overflow: 'hidden' }}>
      <h3 style={{ fontSize: 22, fontWeight: 700, color: '#0070f3', marginBottom: 8 }}>Tareas</h3>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Nombre de tarea"
          value={newName}
          onChange={e => setNewName(e.target.value)}
          style={{ flex: 1, minWidth: 0, padding: '8px 12px', borderRadius: 8, border: '1px solid #e1e8ed', fontSize: 16 }}
        />
        <select value={newColor} onChange={e => setNewColor(e.target.value)} style={{ borderRadius: 8, padding: '8px', border: '1px solid #e1e8ed', fontSize: 16 }}>
          {COLOR_OPTIONS.map(c => <option key={c.value} value={c.value}>{c.name}</option>)}
        </select>
        <button onClick={() => { if (newName) { onCreate(newName, newColor); setNewName(''); } }} style={{ background: '#0070f3', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 16px', fontWeight: 600, cursor: 'pointer', fontSize: 16 }}>Crear</button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {tasks.map(task => (
          <div key={task.id} style={{ 
            background: '#f5f7fa', 
            borderRadius: 12, 
            padding: '16px', 
            boxShadow: task.active ? '0 4px 16px rgba(0, 112, 243, 0.25)' : '0 2px 8px rgba(0, 0, 0, 0.08)', 
            border: task.active ? '2px solid #0070f3' : '1px solid #e1e8ed',
            transition: 'all 0.2s ease'
          }}>
            {/* Nombre de la actividad arriba */}
            <div style={{ 
              marginBottom: 12, 
              textAlign: 'center' 
            }}>
              <h4 style={{ 
                margin: 0, 
                fontSize: 18, 
                fontWeight: 700, 
                color: task.color,
                textShadow: '0 1px 2px rgba(0, 0, 0, 0.1)',
                wordBreak: 'break-word'
              }}>
                {task.name}
              </h4>
              {task.active && (
                <div style={{
                  marginTop: 4,
                  fontSize: 12,
                  color: '#0070f3',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  ● ACTIVA
                </div>
              )}
            </div>
            
            {/* Botones de interacción abajo */}
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 8, 
              flexWrap: 'wrap',
              justifyContent: 'center'
            }}>
              <select 
                value={task.color} 
                onChange={e => onColorChange(task.id, e.target.value)} 
                style={{ 
                  borderRadius: 8, 
                  padding: '6px 8px', 
                  border: '1px solid #e1e8ed', 
                  fontSize: 14,
                  background: '#fff',
                  cursor: 'pointer',
                  minWidth: 80
                }}
              >
                {COLOR_OPTIONS.map(c => <option key={c.value} value={c.value}>{c.name}</option>)}
              </select>
              
              <button 
                onClick={() => onActivate(task.id)} 
                style={{ 
                  background: task.active ? '#ff4b2b' : '#00c6ff', 
                  color: '#fff', 
                  border: 'none', 
                  borderRadius: 8, 
                  padding: '8px 16px', 
                  fontWeight: 600, 
                  cursor: 'pointer', 
                  fontSize: 14,
                  transition: 'all 0.2s ease',
                  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                  minWidth: 80
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-1px)';
                  e.currentTarget.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.15)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
                }}
              >
                {task.active ? 'Parar' : 'Activar'}
              </button>
              
              <button 
                onClick={() => { if (window.confirm('¿Eliminar tarea?')) onDelete(task.id); }} 
                style={{ 
                  background: '#fff', 
                  color: '#ff4b2b', 
                  border: '1px solid #ff4b2b', 
                  borderRadius: 8, 
                  padding: '6px 8px', 
                  fontWeight: 600, 
                  cursor: 'pointer', 
                  fontSize: 16,
                  transition: 'all 0.2s ease',
                  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                  width: 36,
                  height: 36,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = '#ff4b2b';
                  e.currentTarget.style.color = '#fff';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background = '#fff';
                  e.currentTarget.style.color = '#ff4b2b';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
