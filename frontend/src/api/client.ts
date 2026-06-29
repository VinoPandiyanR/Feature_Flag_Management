import { ApiResponse } from '../types';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001';

class ApiClient {
  private getToken(): string | null {
    return localStorage.getItem('token');
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const token = this.getToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers,
    });

    const data: ApiResponse<T> = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Request failed');
    }

    return data;
  }

  // Auth endpoints
  superAdminLogin(email: string, password: string) {
    return this.request<{ token: string; user: { email: string; role: string } }>(
      '/auth/super/login',
      { method: 'POST', body: JSON.stringify({ email, password }) }
    );
  }

  adminSignup(data: {
    name: string;
    email: string;
    password: string;
    organizationId: string;
  }) {
    return this.request('/auth/admin/signup', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  adminLogin(email: string, password: string) {
    return this.request('/auth/admin/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  userSignup(data: {
    name: string;
    email: string;
    password: string;
    organizationId: string;
  }) {
    return this.request('/auth/user/signup', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  userLogin(email: string, password: string) {
    return this.request('/auth/user/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  // Organization endpoints
  getOrganizations() {
    return this.request<import('../types').Organization[]>('/organizations');
  }

  createOrganization(name: string) {
    return this.request<import('../types').Organization>('/organizations', {
      method: 'POST',
      body: JSON.stringify({ name }),
    });
  }

  // Feature flag endpoints
  getFeatureFlags() {
    return this.request<import('../types').FeatureFlag[]>('/features');
  }

  createFeatureFlag(data: { featureKey: string; enabled: boolean }) {
    return this.request<import('../types').FeatureFlag>('/features', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  updateFeatureFlag(id: string, data: { featureKey?: string; enabled?: boolean }) {
    return this.request<import('../types').FeatureFlag>(`/features/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  deleteFeatureFlag(id: string) {
    return this.request(`/features/${id}`, { method: 'DELETE' });
  }

  checkFeature(featureKey: string) {
    return this.request<import('../types').FeatureCheckResult>('/features/check', {
      method: 'POST',
      body: JSON.stringify({ featureKey }),
    });
  }
}

export const api = new ApiClient();
