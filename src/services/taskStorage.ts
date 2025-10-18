// Servicio para manejar localStorage como fallback/alternativa al CSV
export interface Task {
  id: string;
  name: string;
  color: string;
  active: boolean;
  intervals: { start: string; end?: string }[];
}

interface TaskStorage {
  [date: string]: Task[];
}

const STORAGE_KEY = 'task-calendar-data';

export const localStorageService = {
  // Obtener todas las tareas
  getAllTasks(): TaskStorage {
    if (typeof window === 'undefined') return {};
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : {};
    } catch (error) {
      console.error('Error loading from localStorage:', error);
      return {};
    }
  },

  // Obtener tareas de una fecha específica
  getTasksForDate(date: string): Task[] {
    const allTasks = this.getAllTasks();
    return allTasks[date] || [];
  },

  // Guardar tareas para una fecha específica
  saveTasksForDate(date: string, tasks: Task[]): void {
    if (typeof window === 'undefined') return;
    try {
      const allTasks = this.getAllTasks();
      allTasks[date] = tasks;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(allTasks));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  },

  // Eliminar una tarea específica
  deleteTask(date: string, taskId: string): void {
    const tasks = this.getTasksForDate(date);
    const updatedTasks = tasks.filter(task => task.id !== taskId);
    this.saveTasksForDate(date, updatedTasks);
  },

  // Limpiar todos los datos (útil para testing)
  clearAll(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(STORAGE_KEY);
  }
};