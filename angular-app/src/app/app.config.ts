import { provideBrowserGlobalErrorListeners } from '@angular/core';
import type { ApplicationConfig } from '@angular/core';
import { provideOpenFeature } from '@openfeature/angular-sdk';
import { environment } from '../environments/environment';
import { createProvider } from './create-provider';
import { toContext } from './to-context';
import { DemoUsers } from './users';

const firstUser = DemoUsers[0];
if (firstUser === undefined) {
  throw new Error('The app needs at least one demo user.');
}

/**
 * The app's providers. provideOpenFeature sets the provider without waiting: the app renders at once with the
 * defaults in code (or cached values) and updates when flags arrive.
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideOpenFeature({ provider: createProvider({ apiUrl: environment.apiUrl }), context: toContext(firstUser) }),
  ],
};
