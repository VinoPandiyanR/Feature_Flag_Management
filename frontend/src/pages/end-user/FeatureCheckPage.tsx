import { useState } from 'react';
import { api } from '../../api/client';
import { FeatureCheckResult } from '../../types';
import { Layout, Card, Input, Button, Alert } from '../../components/ui';

export function FeatureCheckPage() {
  const [featureKey, setFeatureKey] = useState('');
  const [result, setResult] = useState<FeatureCheckResult | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setResult(null);
    setLoading(true);

    try {
      const response = await api.checkFeature(featureKey);
      if (response.data) {
        setResult(response.data);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Check failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout title="Feature Check">
      <div className="max-w-md mx-auto">
        <Card>
          <h2 className="text-2xl font-bold mb-2 text-center">Check Feature Status</h2>
          <p className="text-gray-500 text-center mb-6 text-sm">
            Enter a feature key to check if it's enabled for your organization
          </p>

          {error && <Alert message={error} type="error" />}

          <form onSubmit={handleSubmit}>
            <Input
              label="Feature Key"
              value={featureKey}
              onChange={setFeatureKey}
              placeholder="e.g. dark_mode"
              required
            />
            <Button type="submit" disabled={loading} className="w-full">
              {loading ? 'Checking...' : 'Check Feature'}
            </Button>
          </form>

          {result && (
            <div className="mt-6 p-4 rounded-lg border-2 text-center">
              <div className="text-sm text-gray-500 mb-2">Feature: {result.featureKey}</div>
              <div
                className={`text-2xl font-bold ${
                  result.enabled ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {result.enabled ? 'ENABLED' : 'DISABLED'}
              </div>
              {!result.exists && (
                <p className="text-xs text-gray-400 mt-2">
                  (Feature flag does not exist — defaulting to disabled)
                </p>
              )}
            </div>
          )}
        </Card>
      </div>
    </Layout>
  );
}
