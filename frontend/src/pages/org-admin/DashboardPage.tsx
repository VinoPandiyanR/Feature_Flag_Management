import { useState, useEffect } from 'react';
import { api } from '../../api/client';
import { FeatureFlag } from '../../types';
import { Layout, Card, Input, Button, Alert } from '../../components/ui';

export function OrgAdminDashboard() {
  const [flags, setFlags] = useState<FeatureFlag[]>([]);
  const [featureKey, setFeatureKey] = useState('');
  const [enabled, setEnabled] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchFlags = async () => {
    try {
      const response = await api.getFeatureFlags();
      if (response.data) {
        setFlags(response.data);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch flags');
    }
  };

  useEffect(() => {
    fetchFlags();
  }, []);

  const resetForm = () => {
    setFeatureKey('');
    setEnabled(false);
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      if (editingId) {
        await api.updateFeatureFlag(editingId, { featureKey, enabled });
        setSuccess('Feature flag updated');
      } else {
        await api.createFeatureFlag({ featureKey, enabled });
        setSuccess('Feature flag created');
      }
      resetForm();
      fetchFlags();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Operation failed');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (flag: FeatureFlag) => {
    setEditingId(flag.id);
    setFeatureKey(flag.featureKey);
    setEnabled(flag.enabled);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this feature flag?')) return;

    try {
      await api.deleteFeatureFlag(id);
      setSuccess('Feature flag deleted');
      fetchFlags();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed');
    }
  };

  const toggleEnabled = async (flag: FeatureFlag) => {
    try {
      await api.updateFeatureFlag(flag.id, { enabled: !flag.enabled });
      fetchFlags();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Toggle failed');
    }
  };

  return (
    <Layout title="Feature Flag Dashboard">
      {error && <Alert message={error} type="error" />}
      {success && <Alert message={success} type="success" />}

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <h2 className="text-xl font-semibold mb-4">
            {editingId ? 'Edit Feature Flag' : 'Create Feature Flag'}
          </h2>
          <form onSubmit={handleSubmit}>
            <Input
              label="Feature Key"
              value={featureKey}
              onChange={setFeatureKey}
              placeholder="e.g. dark_mode"
              required
            />
            <div className="mb-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={enabled}
                  onChange={(e) => setEnabled(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <span className="text-sm font-medium text-gray-700">Enabled</span>
              </label>
            </div>
            <div className="flex gap-2">
              <Button type="submit" disabled={loading}>
                {loading ? 'Saving...' : editingId ? 'Update' : 'Create'}
              </Button>
              {editingId && (
                <Button variant="secondary" onClick={resetForm}>
                  Cancel
                </Button>
              )}
            </div>
          </form>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold mb-4">
            Feature Flags ({flags.length})
          </h2>
          {flags.length === 0 ? (
            <p className="text-gray-500">No feature flags yet.</p>
          ) : (
            <ul className="divide-y divide-gray-200">
              {flags.map((flag) => (
                <li key={flag.id} className="py-3 flex items-center justify-between">
                  <div>
                    <div className="font-medium text-gray-800">{flag.featureKey}</div>
                    <button
                      onClick={() => toggleEnabled(flag)}
                      className={`text-xs px-2 py-0.5 rounded-full mt-1 ${
                        flag.enabled
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {flag.enabled ? 'Enabled' : 'Disabled'}
                    </button>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="secondary" onClick={() => handleEdit(flag)}>
                      Edit
                    </Button>
                    <Button variant="danger" onClick={() => handleDelete(flag.id)}>
                      Delete
                    </Button>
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
