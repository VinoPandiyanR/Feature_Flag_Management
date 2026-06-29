import { useState, useEffect } from 'react';
import { api } from '../../api/client';
import { Organization } from '../../types';
import { Layout, Card, Input, Button, Alert } from '../../components/ui';

export function SuperAdminDashboard() {
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [newOrgName, setNewOrgName] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchOrganizations = async () => {
    try {
      const response = await api.getOrganizations();
      if (response.data) {
        setOrganizations(response.data);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch organizations');
    }
  };

  useEffect(() => {
    fetchOrganizations();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await api.createOrganization(newOrgName);
      setNewOrgName('');
      setSuccess('Organization created successfully');
      fetchOrganizations();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create organization');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout title="Super Admin Dashboard">
      {error && <Alert message={error} type="error" />}
      {success && <Alert message={success} type="success" />}

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <h2 className="text-xl font-semibold mb-4">Create Organization</h2>
          <form onSubmit={handleCreate}>
            <Input
              label="Organization Name"
              value={newOrgName}
              onChange={setNewOrgName}
              placeholder="Enter organization name"
              required
            />
            <Button type="submit" disabled={loading}>
              {loading ? 'Creating...' : 'Create Organization'}
            </Button>
          </form>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold mb-4">
            Organizations ({organizations.length})
          </h2>
          {organizations.length === 0 ? (
            <p className="text-gray-500">No organizations yet.</p>
          ) : (
            <ul className="divide-y divide-gray-200">
              {organizations.map((org) => (
                <li key={org.id} className="py-3">
                  <div className="font-medium text-gray-800">{org.name}</div>
                  <div className="text-xs text-gray-500 mt-1">
                    ID: {org.id}
                  </div>
                  <div className="text-xs text-gray-400">
                    Created: {new Date(org.createdAt).toLocaleDateString()}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </Layout>
  );
}
