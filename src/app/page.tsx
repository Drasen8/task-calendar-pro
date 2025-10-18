"use client";
import React from 'react';
import { Calendar } from '../components/Calendar';
import { TaskBar, Task } from '../components/TaskBar';
import { Timeline } from '../components/Timeline';

function formatDate(date: Date) {
  // Formato YYYY-MM-DD en hora local
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function HomePage() {
  const [selectedDate, setSelectedDate] = React.useState(new Date());
  const [tasks, setTasks] = React.useState<Task[]>([]);

  // Cargar tareas del día - con fallback a localStorage
  React.useEffect(() => {
    const loadTasks = async () => {
      try {
        // Intentar cargar desde API primero
        const response = await fetch(`/api/tasks?date=${formatDate(selectedDate)}`);
        const data = await response.json();
        
        if (response.ok && Array.isArray(data)) {
          setTasks(data.map((row: any) => {
            const intervals = row.intervals || [];
            const isActive = intervals.length > 0 && !intervals[intervals.length - 1].end;
            return {
              id: row.id,
              name: row.name,
              color: row.color,
              active: isActive,
              intervals,
            };
          }));
        } else {
          throw new Error('API response not valid');
        }
      } catch (err) {
        console.warn('API fallback to localStorage:', err);
        // Fallback: cargar desde localStorage
        const { localStorageService } = await import('../services/taskStorage');
        const localTasks = localStorageService.getTasksForDate(formatDate(selectedDate));
        setTasks(localTasks);
      }
    };
    
    loadTasks();
  }, [selectedDate]);

  // Guardar tareas con fallback a localStorage
  const saveTasks = async (newTasks: Task[]) => {
    try {
      // Intentar guardar en API primero
      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date: formatDate(selectedDate),
          tasks: newTasks,
        }),
      });
      
      if (!response.ok) {
        throw new Error('API save failed');
      }
    } catch (err) {
      console.warn('API save failed, using localStorage:', err);
      // Fallback: guardar en localStorage
      const { localStorageService } = await import('../services/taskStorage');
      localStorageService.saveTasksForDate(formatDate(selectedDate), newTasks);
    }
  };

  // Crear tarea
  const handleCreate = (name: string, color: string) => {
    const newTask: Task = {
      id: name,
      name,
      color,
      active: false,
      intervals: [],
    };
    const newTasks = [...tasks, newTask];
    setTasks(newTasks);
    saveTasks(newTasks);
  };

  // Activar tarea
  const handleActivate = (id: string) => {
    // Guardar hora local en formato ISO (pero con offset local)
    const now = new Date();
    const localISO = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}T${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}:${String(now.getSeconds()).padStart(2,'0')}`;
    let newTasks = tasks.map(task => {
      if (task.id === id) {
        if (!task.active) {
          // Activar y empezar intervalo
          return {
            ...task,
            active: true,
            intervals: [...task.intervals, { start: localISO }],
          };
        } else {
          // Parar tarea
          const intervals = [...task.intervals];
          if (intervals.length > 0 && !intervals[intervals.length - 1].end) {
            intervals[intervals.length - 1].end = localISO;
          }
          return { ...task, active: false, intervals };
        }
      } else if (task.active) {
        // Parar cualquier otra tarea activa
        const intervals = [...task.intervals];
        if (intervals.length > 0 && !intervals[intervals.length - 1].end) {
          intervals[intervals.length - 1].end = localISO;
        }
        return { ...task, active: false, intervals };
      }
      return task;
    });
    setTasks(newTasks);
    saveTasks(newTasks);
  };

  // Eliminar tarea
  const handleDelete = (id: string) => {
    fetch('/api/tasks', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        date: formatDate(selectedDate),
        taskId: id,
      }),
    }).then(() => {
      setTasks(tasks.filter(t => t.id !== id));
    }).catch(err => console.error('Error deleting task:', err));
  };

  // Cambiar color
  const handleColorChange = (id: string, color: string) => {
    const newTasks = tasks.map(t => t.id === id ? { ...t, color } : t);
    setTasks(newTasks);
    saveTasks(newTasks);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      display: 'flex',
      flexDirection: 'column',
    }}>
      <header style={{
        padding: '32px 0 16px 0',
        textAlign: 'center',
        background: 'rgba(255,255,255,0.8)',
        boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
        fontSize: 32,
        fontWeight: 700,
        letterSpacing: 1,
        color: '#2d3a4a',
      }}>
        Task Calendar Pro
      </header>
      <main style={{
        flex: 1,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        gap: 40,
        padding: '40px 0',
        maxWidth: 1200,
        margin: '0 auto',
      }}>
        <div style={{
          background: '#fff',
          borderRadius: 16,
          boxShadow: '0 4px 24px rgba(44,62,80,0.08)',
          padding: 32,
          minWidth: 320,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}>
          <Calendar selectedDate={selectedDate} onDateChange={setSelectedDate} />
        </div>
        <div style={{
          background: '#fff',
          borderRadius: 16,
          boxShadow: '0 4px 24px rgba(44,62,80,0.08)',
          padding: 32,
          minWidth: 420,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}>
          <Timeline tasks={tasks} />
        </div>
        <div style={{
          background: '#fff',
          borderRadius: 16,
          boxShadow: '0 4px 24px rgba(44,62,80,0.08)',
          padding: 32,
          minWidth: 400,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}>
          <TaskBar
            tasks={tasks}
            onCreate={handleCreate}
            onActivate={handleActivate}
            onDelete={handleDelete}
            onColorChange={handleColorChange}
          />
        </div>
      </main>
      <footer style={{
        textAlign: 'center',
        padding: '16px 0',
        background: 'rgba(255,255,255,0.7)',
        fontSize: 16,
        color: '#6c7a89',
        letterSpacing: 1,
        boxShadow: '0 -2px 8px rgba(0,0,0,0.03)',
      }}>
        &copy; 2025 Task Calendar Pro
      </footer>
    </div>
  );
}