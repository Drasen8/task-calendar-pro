// Servicio de almacenamiento local para reemplazar la API cuando se despliega en GitHub Pages
import { Task } from '../components/TaskBar';

const STORAGE_KEY = 'nelito-tasks';

export interface StoredTaskData {
  [date: string]: Task[];
}

// Cargar todas las tareas almacenadas
export const loadAllTasks = (): StoredTaskData => {
  if (typeof window === 'undefined') return {};
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch (error) {
    console.error('Error loading tasks from localStorage:', error);
    return {};
  }
};

// Guardar todas las tareas
export const saveAllTasks = (data: StoredTaskData): void => {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving tasks to localStorage:', error);
  }
};

// Cargar tareas de una fecha específica
export const loadTasksForDate = (date: string): Task[] => {
  const allTasks = loadAllTasks();
  return allTasks[date] || [];
};

// Guardar tareas para una fecha específica
export const saveTasksForDate = (date: string, tasks: Task[]): void => {
  const allTasks = loadAllTasks();
  allTasks[date] = tasks;
  saveAllTasks(allTasks);
};

// Eliminar una tarea específica
export const deleteTaskForDate = (date: string, taskId: string): void => {
  const allTasks = loadAllTasks();
  if (allTasks[date]) {
    allTasks[date] = allTasks[date].filter(task => task.id !== taskId);
    saveAllTasks(allTasks);
  }
};

// Exportar datos como CSV (para backup)
export const exportToCSV = (): string => {
  const allTasks = loadAllTasks();
  let csv = 'Date,Task ID,Task Name,Color,Active,Intervals\n';
  
  Object.entries(allTasks).forEach(([date, tasks]) => {
    tasks.forEach(task => {
      const intervals = task.intervals.map(interval => 
        `${interval.start}${interval.end ? `-${interval.end}` : '-ONGOING'}`
      ).join(';');
      
      csv += `${date},"${task.id}","${task.name}",${task.color},${task.active},"${intervals}"\n`;
    });
  });
  
  return csv;
};

// Importar datos desde CSV
export const importFromCSV = (csvData: string): boolean => {
  try {
    const lines = csvData.split('\n').slice(1); // Skip header
    const allTasks: StoredTaskData = {};
    
    lines.forEach(line => {
      if (line.trim()) {
        const [date, id, name, color, active, intervals] = line.split(',');
        
        if (!allTasks[date]) {
          allTasks[date] = [];
        }
        
        const intervalArray = intervals.replace(/"/g, '').split(';').map(interval => {
          const [start, end] = interval.split('-');
          return end === 'ONGOING' ? { start } : { start, end };
        }).filter(interval => interval.start);
        
        allTasks[date].push({
          id: id.replace(/"/g, ''),
          name: name.replace(/"/g, ''),
          color: color.trim(),
          active: active.trim() === 'true',
          intervals: intervalArray
        });
      }
    });
    
    saveAllTasks(allTasks);
    return true;
  } catch (error) {
    console.error('Error importing CSV:', error);
    return false;
  }
};
