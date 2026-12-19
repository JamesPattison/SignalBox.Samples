import { useContextMutator } from '@openfeature/react-sdk';
import { useState } from 'react';
import type { ReactNode } from 'react';
import { toContext } from './toContext';
import { DemoUsers } from './users';

/** Picks the demo user; a change replaces the evaluation context, and the provider fetches that user's values. */
export function UserPicker(): ReactNode {
  const { setContext } = useContextMutator();
  const [userKey, setUserKey] = useState(DemoUsers[0]?.key ?? '');
  const picked = DemoUsers.find((user) => user.key === userKey);
  const pick = (key: string): void => {
    const user = DemoUsers.find((candidate) => candidate.key === key);
    if (user !== undefined) {
      setUserKey(key);
      void setContext(toContext(user));
    }
  };
  return (
    <div className="user-picker">
      <label htmlFor="user">User</label>
      <select id="user" value={userKey} onChange={(event) => { pick(event.target.value); }}>
        {DemoUsers.map((user) => <option key={user.key} value={user.key}>{`${user.name} (${user.country}, ${user.plan})`}</option>)}
      </select>
      {picked !== undefined && <p className="user-note">{picked.note}</p>}
    </div>
  );
}
