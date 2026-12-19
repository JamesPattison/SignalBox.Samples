import type { ReactNode } from 'react';
import { FlagPanel } from './FlagPanel';
import { ProviderStatusLine } from './ProviderStatusLine';
import { UserPicker } from './UserPicker';
import './App.css';

/** The React sample: pick a user, see their flag values. */
export function App(): ReactNode {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Signalbox React sample</h1>
        <UserPicker />
      </header>
      <ProviderStatusLine />
      <FlagPanel />
    </div>
  );
}
