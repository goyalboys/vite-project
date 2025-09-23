import { useParams } from 'react-router-dom';

export function User() {
  const { id } = useParams();
  
  return (
    <div className="bg-white p-8 rounded-xl shadow-sm">
      <div className="text-center">
        <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">User Profile</h1>
        <p className="text-lg text-gray-600 mb-6">User ID: <span className="font-semibold text-blue-600">{id}</span></p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-2">Profile Information</h3>
            <p className="text-gray-600">This is a demo user profile page. In a real application, you would fetch user data based on the ID.</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-2">Activity</h3>
            <p className="text-gray-600">User activity and statistics would be displayed here.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
