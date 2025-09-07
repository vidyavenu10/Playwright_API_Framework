import { test as base, expect } from '@playwright/test';
import { allure } from 'allure-playwright';

export const test = base;

test.beforeEach(async ({}, testInfo) => {
  const env = testInfo.project.metadata.env || '';
  const market = testInfo.project.metadata.market || '';
  allure.label('env', env);
  allure.label('market', market);
});
