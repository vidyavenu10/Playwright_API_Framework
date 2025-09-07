// src/tests/users.spec.ts
import { test } from '@playwright/test';
import { getConfig } from '../config/env.config';
import { ApiClient } from '../utils/apiClient';
import { expectStatus, validateSchema } from '../utils/assertions';

interface User {
  id: number;
  name: string;
  email: string;
}

// JSON schema for User validation
const userSchema = {
  type: 'object',
  properties: {
    id: { type: 'number' },
    name: { type: 'string' },
    email: { type: 'string' },
  },
  required: ['id', 'name', 'email'],
  additionalProperties: true,
} as const;

test.describe('Users API', () => {
  let client: ApiClient;

  test.beforeAll(async ({}, testInfo) => {
    const env = testInfo.project.metadata.env;
    const market = testInfo.project.metadata.market;
    const config = getConfig(env, market);

    client = new ApiClient(
      config.baseUrl,
      config.apiKey ? { Authorization: `Bearer ${config.apiKey}` } : {}
    );
    await client.init();
  });

  test.afterAll(async () => {
    await client.dispose();
  });

  test('GET /users should return list of users', async () => {
    const response = await client.get('/users');

    // Validate status
    await expectStatus(response, 200);

    // Parse JSON once
    const data = await response.json();
    console.log('API Response:', data);

    // Validate schema
    validateSchema<User[]>(data, { type: 'array', items: userSchema });
  });
});
