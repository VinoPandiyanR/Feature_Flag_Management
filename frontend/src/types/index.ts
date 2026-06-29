export type Role = 'SUPER_ADMIN' | 'ORG_ADMIN' | 'END_USER';

export interface User {
  id?: string;
  name?: string;
  email: string;
  role: Role;
  organizationId?: string | null;
}

export interface Organization {
  id: string;
  name: string;
  createdAt: string;
}

export interface FeatureFlag {
  id: string;
  featureKey: string;
  enabled: boolean;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  errors?: { field: string; message: string }[];
}

export interface AuthData {
  token: string;
  user: User;
}

export interface FeatureCheckResult {
  featureKey: string;
  enabled: boolean;
  exists: boolean;
}
