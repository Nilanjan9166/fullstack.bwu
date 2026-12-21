import dotenv from 'dotenv';

dotenv.config();

export const APP_CONFIG = Object.freeze({
  port: Number(process.env.PORT) || 3000,
  host: '0.0.0.0',
  nodeEnv: process.env.NODE_ENV || 'development',
  isProduction: process.env.NODE_ENV === 'production',
  maxTrialEntries: 200,
});
