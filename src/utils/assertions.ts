// src/utils/assertions.ts
import Ajv, { JSONSchemaType } from 'ajv';
import { APIResponse } from '@playwright/test';

const ajv = new Ajv();

/**
 * Validate the HTTP status code
 */
export async function expectStatus(response: APIResponse, status: number) {
  if (response.status() !== status) {
    throw new Error(`Expected status ${status}, but got ${response.status()}`);
  }
}

/**
 * Validate JSON schema
 * ✅ Accepts parsed JSON instead of APIResponse
 */
export function validateSchema<T>(data: T, schema: JSONSchemaType<T>) {
  const validate = ajv.compile(schema);
  const valid = validate(data);

  if (!valid) {
    throw new Error(
      `Schema validation failed:\n${JSON.stringify(validate.errors, null, 2)}`
    );
  }
}
