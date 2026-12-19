import type { ComponentFixture } from '@angular/core/testing';

/** Small queries over a rendered fixture, by what a person sees: headings, labels, text. */
export class Page {
  constructor(private readonly fixture: ComponentFixture<unknown>) {}

  private get root(): HTMLElement {
    return this.fixture.nativeElement as HTMLElement;
  }

  /** The h2 whose text is exactly this, or null. */
  heading(name: string): HTMLHeadingElement | null {
    return Array.from(this.root.querySelectorAll('h2')).find((h) => h.textContent.trim() === name) ?? null;
  }

  /** The select whose label reads this. */
  select(label: string): HTMLSelectElement {
    const forId = Array.from(this.root.querySelectorAll('label')).find((l) => l.textContent.trim() === label)?.htmlFor;
    const select = forId === undefined ? null : this.root.querySelector<HTMLSelectElement>(`select#${forId}`);
    if (select === null) {
      throw new Error(`No select labelled ${label}`);
    }
    return select;
  }

  /** Picks an option the way a person would: sets the value and fires change. */
  choose(label: string, value: string): void {
    const select = this.select(label);
    select.value = value;
    select.dispatchEvent(new Event('change'));
  }

  /** Whether any element's own text is exactly this. */
  hasText(text: string): boolean {
    return Array.from(this.root.querySelectorAll('*')).some((el) => el.children.length === 0 && el.textContent.trim() === text);
  }

  /** The text of the status line. */
  status(): string {
    return this.root.querySelector('[role="status"]')?.textContent.trim() ?? '';
  }

  /** The value shown for a flag in the labelled "Flag values" region. */
  flagValue(key: string): string {
    const region = this.root.querySelector('section[aria-label="Flag values"]');
    const term = Array.from(region?.querySelectorAll('dt') ?? []).find((dt) => dt.textContent.trim() === key);
    return term?.nextElementSibling?.textContent.trim() ?? '';
  }
}
