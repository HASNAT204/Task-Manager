import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="text-center py-12">
      <h2 className="text-3xl font-bold text-gray-900 mb-2">404 - Not Found</h2>
      <p className="text-gray-600 mb-6">The page or task you're looking for doesn't exist.</p>
      <Link
        href="/"
        className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
      >
        Go Back Home
      </Link>
    </div>
  );
}

