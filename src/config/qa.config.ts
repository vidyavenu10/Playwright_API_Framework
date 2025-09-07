// Define a type for clarity
export type MarketConfig = {
  baseUrl: string;
  apiKey: string;
};

// QA environment config
export const QA_CONFIG: Record<string, MarketConfig> = {
  Mexico: { baseUrl: 'https://jsonplaceholder.typicode.com', apiKey: '' },
  America: { baseUrl: 'https://jsonplaceholder.typicode.com', apiKey: '' }
};
