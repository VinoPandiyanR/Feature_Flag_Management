import { Link } from 'react-router-dom';

export function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Feature Flag Management
          </h1>
          <p className="text-gray-600">
            Multi-tenant feature flag system with role-based access control
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Link
            to="/super-admin"
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border-t-4 border-purple-500"
          >
            <div className="text-purple-600 text-2xl mb-3">👑</div>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">Super Admin</h2>
            <p className="text-sm text-gray-600">
              Create and manage organizations
            </p>
          </Link>

          <Link
            to="/org-admin"
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border-t-4 border-blue-500"
          >
            <div className="text-blue-600 text-2xl mb-3">⚙️</div>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">Org Admin</h2>
            <p className="text-sm text-gray-600">
              Manage feature flags for your organization
            </p>
          </Link>

          <Link
            to="/end-user"
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border-t-4 border-green-500"
          >
            <div className="text-green-600 text-2xl mb-3">👤</div>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">End User</h2>
            <p className="text-sm text-gray-600">
              Check if features are enabled
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
