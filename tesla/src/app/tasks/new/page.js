import TaskForm from '@/components/TaskForm';
import Link from 'next/link';

export default function NewTaskPage() {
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
        <h2 className="text-2xl font-bold text-gray-900 mt-2">Create New Task</h2>
        <p className="text-gray-600 mt-1">Add a new task to your list</p>
      </div>

      <TaskForm mode="create" />
    </div>
  );
}

