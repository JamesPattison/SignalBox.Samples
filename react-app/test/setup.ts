import '@testing-library/jest-dom/vitest';
import { OpenFeature } from '@openfeature/web-sdk';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

afterEach(async () => {
  cleanup();
  await OpenFeature.clearProviders();
  await OpenFeature.clearContext();
});
