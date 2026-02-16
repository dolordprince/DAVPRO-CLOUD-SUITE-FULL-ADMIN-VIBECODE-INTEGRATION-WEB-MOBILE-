
export type UserRole = 'admin' | 'user';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  status: 'active' | 'suspended' | 'pending';
  storageUsed: number;
  storageLimit: number;
  joinedDate: string;
  lastLogin?: string;
  fullName?: string;
}

export interface NextcloudCredentials {
  serverUrl: string;
  username: string;
  appPassword: string;
  lastVerified?: string;
}

export interface FileData {
  id: string;
  name: string;
  size: number;
  type: string;
  lastModified: string;
  ownerId: string;
  encryptionStatus: 'AES-256' | 'RSA-4096' | 'Unencrypted';
}

export interface SystemSettings {
  maintenanceMode: boolean;
  defaultStorageQuota: number;
  themeColor: string;
  animationsEnabled: boolean;
  allowedTypes: string[];
  landingPageText: string;
  leadMagnetEnabled: boolean;
}

export interface SecurityLog {
  id: string;
  event: string;
  user: string;
  userId: string;
  ipAddress: string;
  resource: string;
  timestamp: string;
  icon: string;
  color: string;
  severity: 'low' | 'medium' | 'high';
}

export interface AuditItem {
  feature: string;
  status: 'passing' | 'failing' | 'warning';
  message: string;
}

export interface MobileConfig {
  appName: string;
  version: string;
  webViewUrl: string;
  themeSync: boolean;
  roleLock: boolean;
}
