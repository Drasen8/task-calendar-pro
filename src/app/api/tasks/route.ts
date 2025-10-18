import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

// Almacenamiento temporal en memoria para Vercel
// ADVERTENCIA: Los datos se perderán cuando la función serverless se reinicie
// Para producción, usar una base de datos externa (Supabase, PlanetScale, etc.)
let memoryStorage: { [key: string]: any[] } = {};

interface Task {
  id: string;
  name: string;
  color: string;
  intervals: { start: string; end?: string }[];
}

interface StoredTask {
  date: string;
  id: string;
  name: string;
  color: string;
  intervals: { start: string; end?: string }[];
}

// Simular lectura de datos
function readData(): StoredTask[] {
  const allTasks: StoredTask[] = [];
  Object.entries(memoryStorage).forEach(([date, tasks]) => {
    tasks.forEach((task: any) => {
      allTasks.push({
        date,
        id: task.id,
        name: task.name,
        color: task.color,
        intervals: task.intervals
      });
    });
  });
  return allTasks;
}

// Simular escritura de datos
function writeData(date: string, tasks: Task[]) {
  memoryStorage[date] = tasks;
}

// GET - Obtener tareas por fecha
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const date = searchParams.get('date');
    
    if (!date) {
      return NextResponse.json({ error: 'Date parameter is required' }, { status: 400 });
    }

    const tasksForDate = memoryStorage[date] || [];
    return NextResponse.json(tasksForDate);
  } catch (error) {
    console.error('Error reading tasks:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// POST - Guardar tareas
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { date, tasks } = body;

    if (!date || !Array.isArray(tasks)) {
      return NextResponse.json({ error: 'Date and tasks are required' }, { status: 400 });
    }

    // Guardar directamente en memoria
    writeData(date, tasks);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error saving tasks:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// DELETE - Eliminar tarea
export async function DELETE(request: NextRequest) {
  try {
    const body = await request.json();
    const { date, taskId } = body;

    if (!date || !taskId) {
      return NextResponse.json({ error: 'Date and taskId are required' }, { status: 400 });
    }

    const currentTasks = memoryStorage[date] || [];
    const filteredTasks = currentTasks.filter(task => task.id !== taskId);
    
    writeData(date, filteredTasks);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting task:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
