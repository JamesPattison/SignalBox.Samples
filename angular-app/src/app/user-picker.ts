import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { OpenFeature } from '@openfeature/web-sdk';
import { toContext } from './to-context';
import { DemoUsers } from './users';

/** Picks the demo user; a change replaces the evaluation context, and the provider fetches that user's values. */
@Component({
  selector: 'app-user-picker',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="user-picker">
      <label for="user">User</label>
      <select id="user" [value]="userKey()" (change)="pick($any($event.target).value)">
        @for (user of users; track user.key) {
          <option [value]="user.key">{{ user.name }} ({{ user.country }}, {{ user.plan }})</option>
        }
      </select>
      @if (picked(); as user) {
        <p class="user-note">{{ user.note }}</p>
      }
    </div>
  `,
})
export class UserPicker {
  protected readonly users = DemoUsers;
  protected readonly userKey = signal(DemoUsers[0]?.key ?? '');
  protected readonly picked = computed(() => DemoUsers.find((user) => user.key === this.userKey()));

  protected pick(key: string): void {
    const user = DemoUsers.find((candidate) => candidate.key === key);
    if (user !== undefined) {
      this.userKey.set(key);
      void OpenFeature.setContext(toContext(user));
    }
  }
}
