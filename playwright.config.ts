import { defineConfig } from '@playwright/test';
import { getConfig, Environment, Market } from './src/config/env.config';

const envs: Environment[] = ['qa', 'uat', 'prod'];
const markets: Market[] = ['Mexico', 'America'];

const projects = envs.flatMap(env =>
  markets.map(market => {
    const c = getConfig(env, market);
    return {
      name: `${env}-${market}`,
      use: {
        baseURL: c.baseUrl,
        ...(c.apiKey && { extraHTTPHeaders: { Authorization: `Bearer ${c.apiKey}` } }),
      },
      metadata: {
        env,
        market
      }
    };
  })
);

export default defineConfig({
  testDir: 'src/tests',
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/html-report', open: 'never' }],
    ['allure-playwright']
  ],
  projects,
});
