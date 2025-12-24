import TaskForm from '@/components/TaskForm';
import Link from 'next/link';
import { notFound } from 'next/navigation';

async function getTask(id) {
  try {
    // In Next.js App Router, we need to use absolute URL for server-side fetch
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const response = await fetch(`${baseUrl}/api/tasks`, {
      cache: 'no-store',
    });
    
    if (!response.ok) {
      return null;
    }
    
    const tasks = await response.json();
    return tasks.find(task => task.id === id);
  } catch (error) {
    return null;
  }
}

export default async function EditTaskPage({ params }) {
  const { id } = params;
  const task = await getTask(id);
  
  if (!task) {
    notFound();
  }

  return (
    <div>
      <div className="mb-6">
        <Link 
          href="/" 
          className="text-blue-600 hover:text-blue-700 text-sm font-medium mb-2 inline-flex items-center"
        >
          <svg 
            className="w-4 h-4 mr-1" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M15 19l-7-7 7-7" 
            />
          </svg>
          Back to Tasks
        </Link>
        <h2 className="text-2xl font-bold text-gray-900 mt-2">Edit Task</h2>
        <p className="text-gray-600 mt-1">Update task details</p>
      </div>

      <TaskForm task={task} mode="edit" />
    </div>
  );
}

