export type Environment = 'qa' | 'uat' | 'prod';
export type Market = 'Mexico' | 'America';

export type MarketConfig = {
  baseUrl: string;
  apiKey?: string;
};

// Example configuration
const QA_CONFIG: Record<string, MarketConfig> = {
  Mexico: { baseUrl: 'https://jsonplaceholder.typicode.com' },
  America: { baseUrl: 'https://jsonplaceholder.typicode.com' }
};

export function getConfig(env: Environment, market: Market): MarketConfig {
  switch(env) {
    case 'qa': return QA_CONFIG[market];
    default: return QA_CONFIG[market]; // Add other env configs if needed
  }
}
