import React from 'react';
import { Task } from './TaskBar';

interface TimelineProps {
  tasks: Task[];
}

function formatTime(t: string) {
  const d = new Date(t);
  return d.toLocaleTimeString();
}

export const Timeline: React.FC<TimelineProps> = ({ tasks }) => {
  // Flatten intervals for all tasks
  const intervals = tasks.flatMap(task =>
    task.intervals.map(interval => ({ ...interval, color: task.color, name: task.name }))
  ).sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());

  return (
    <div style={{ width: '100%', maxWidth: 420, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <h3 style={{ fontSize: 22, fontWeight: 700, color: '#0070f3', marginBottom: 8 }}>Línea temporal</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {intervals.length === 0 && <span style={{ color: '#888', fontSize: 16 }}>No hay tareas registradas hoy.</span>}
        {intervals.map((interval, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16, background: '#f5f7fa', borderRadius: 8, padding: '10px 16px', boxShadow: '0 2px 8px rgba(44,62,80,0.06)' }}>
            <div style={{ width: 28, height: 28, background: interval.color, borderRadius: '50%', border: '2px solid #fff', boxShadow: '0 2px 8px ' + interval.color + '55' }} />
            <span style={{ fontWeight: 600, color: interval.color, fontSize: 17 }}>{interval.name}</span>
            <span style={{ fontSize: 16, color: '#2d3a4a', background: '#fff', borderRadius: 6, padding: '2px 8px', fontWeight: 500 }}>{formatTime(interval.start)} - {interval.end ? formatTime(interval.end) : 'En curso'}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
