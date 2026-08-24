import { expect } from '@playwright/test';

export function requireEnvironmentVariable(name: string): string {
  const value = process.env[name];
  expect(value, `${name} must be set before running the test`).toBeTruthy();
  return value as string;
}