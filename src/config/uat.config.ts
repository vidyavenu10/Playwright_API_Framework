// Define a type for clarity
export type MarketConfig = {
  baseUrl: string;
  apiKey: string;
};

// UAT environment config
export const UAT_CONFIG: Record<string, MarketConfig> = {
  Mexico: { baseUrl: 'https://uat-mx.api.example.com', apiKey: 'UAT_MEX_API_KEY' },
  America: { baseUrl: 'https://uat-us.api.example.com', apiKey: 'UAT_US_API_KEY' }
};
