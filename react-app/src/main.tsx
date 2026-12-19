import { OpenFeatureProvider } from '@openfeature/react-sdk';
import { OpenFeature } from '@openfeature/web-sdk';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { createProvider } from './createProvider';
import { toContext } from './toContext';
import { DemoUsers } from './users';

const firstUser = DemoUsers[0];
const root = document.getElementById('root');
if (firstUser === undefined || root === null) {
  throw new Error('The page needs a #root element and at least one demo user.');
}

// Not awaited: the app renders at once with the defaults in code (or cached values) and updates when flags arrive.
void OpenFeature.setProvider(createProvider({ apiUrl: import.meta.env['VITE_SIGNALBOX_API_URL'] as string | undefined }), toContext(firstUser));

createRoot(root).render(
  <StrictMode>
    <OpenFeatureProvider>
      <App />
    </OpenFeatureProvider>
  </StrictMode>,
);
