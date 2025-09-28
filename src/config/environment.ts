import * as dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

export interface EnvironmentConfig {
  baseUrl: string;
  apiUrl: string;
  browser: string;
  headless: boolean;
  slowMo: number;
  timeout: number;
  retries: number;
  parallel: number;
  viewport: {
    width: number;
    height: number;
  };
  mobile: boolean;
  debug: boolean;
}

export const config: EnvironmentConfig = {
  baseUrl: process.env.BASE_URL || 'https://example.com',
  apiUrl: process.env.API_URL || 'https://api.example.com',
  browser: process.env.BROWSER || 'chromium',
  headless: process.env.HEADLESS === 'true' || process.env.CI === 'true',
  slowMo: parseInt(process.env.SLOW_MO || '0'),
  timeout: parseInt(process.env.TIMEOUT || '30000'),
  retries: parseInt(process.env.RETRIES || '2'),
  parallel: parseInt(process.env.PARALLEL || '4'),
  viewport: {
    width: parseInt(process.env.VIEWPORT_WIDTH || '1280'),
    height: parseInt(process.env.VIEWPORT_HEIGHT || '720')
  },
  mobile: process.env.MOBILE === 'true',
  debug: process.env.DEBUG === 'true'
};

export default config;
