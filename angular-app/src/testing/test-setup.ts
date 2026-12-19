import { OpenFeature } from '@openfeature/web-sdk';
import { afterEach } from 'vitest';

afterEach(async () => {
  await OpenFeature.clearProviders();
  await OpenFeature.clearContext();
});
