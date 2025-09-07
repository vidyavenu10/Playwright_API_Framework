// Define a type for clarity
export type MarketConfig = {
  baseUrl: string;
  apiKey: string;
};

// PROD environment config
export const PROD_CONFIG: Record<string, MarketConfig> = {
  Mexico: { baseUrl: 'https://prod-mx.api.example.com', apiKey: 'PROD_MEX_API_KEY' },
  America: { baseUrl: 'https://prod-us.api.example.com', apiKey: 'PROD_US_API_KEY' }
};
