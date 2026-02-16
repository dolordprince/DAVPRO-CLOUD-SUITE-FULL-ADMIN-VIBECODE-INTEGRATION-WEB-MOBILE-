
import { MobileConfig } from '../types';

export const validateMobileBuild = (config: MobileConfig) => {
  const errors: string[] = [];
  if (!config.webViewUrl.startsWith('https')) errors.push('WebView URL must be secure (HTTPS).');
  if (!config.roleLock) errors.push('Role Lock must be enabled for mobile distribution.');
  return {
    valid: errors.length === 0,
    errors
  };
};
