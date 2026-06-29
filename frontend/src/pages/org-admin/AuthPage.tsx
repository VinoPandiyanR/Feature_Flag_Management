import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../../api/client';
import { useAuth } from '../../contexts/AuthContext';
import { Layout, Card, Input, Button, Alert } from '../../components/ui';

export function OrgAdminAuthPage() {
  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [organizationId, setOrganizationId] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = isSignup
        ? await api.adminSignup({ name, email, password, organizationId })
        : await api.adminLogin(email, password);

      if (response.data) {
        const data = response.data as { token: string; user: { email: string; role: string; name?: string; organizationId?: string } };
        login(data.token, {
          email: data.user.email,
          name: data.user.name,
          role: 'ORG_ADMIN',
          organizationId: data.user.organizationId,
        });
        navigate('/org-admin/dashboard');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout title="Organization Admin">
      <div className="max-w-md mx-auto">
        <Card>
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setIsSignup(false)}
              className={`flex-1 py-2 rounded-md font-medium ${
                !isSignup ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setIsSignup(true)}
              className={`flex-1 py-2 rounded-md font-medium ${
                isSignup ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'
              }`}
            >
              Signup
            </button>
          </div>

          <h2 className="text-2xl font-bold mb-6 text-center">
            {isSignup ? 'Admin Signup' : 'Admin Login'}
          </h2>

          {error && <Alert message={error} type="error" />}

          <form onSubmit={handleSubmit}>
            {isSignup && (
              <>
                <Input label="Name" value={name} onChange={setName} required />
                <Input
                  label="Organization ID"
                  value={organizationId}
                  onChange={setOrganizationId}
                  placeholder="UUID from Super Admin"
                  required
                />
              </>
            )}
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={setEmail}
              required
            />
            <Input
              label="Password"
              type="password"
              value={password}
              onChange={setPassword}
              required
            />
            <Button type="submit" disabled={loading} className="w-full">
              {loading ? 'Please wait...' : isSignup ? 'Sign Up' : 'Login'}
            </Button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-4">
            <Link to="/" className="text-blue-600 hover:underline">
              Back to Home
            </Link>
          </p>
        </Card>
      </div>
    </Layout>
  );
}
