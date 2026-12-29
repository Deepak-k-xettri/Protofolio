import type {
  NavSectionId,
  ProjectCategory,
  ProjectSlot,
} from '../data/content';
import type { ShowcaseCategory, ShowcaseProject } from '../data/showcase';

export function filterProjectSlots(
  slots: readonly ProjectSlot[],
  category: ProjectCategory
): ProjectSlot[] {
  if (category === 'All') {
    return [...slots];
  }
  return slots.filter((slot) => slot.category === category);
}

export function filterShowcaseProjects(
  projects: readonly ShowcaseProject[],
  category: ShowcaseCategory
): ShowcaseProject[] {
  if (category === 'All') {
    return [...projects];
  }
  return projects.filter((project) => project.category === category);
}

export function filterShowcaseByTag(
  projects: readonly ShowcaseProject[],
  tag: string | null
): ShowcaseProject[] {
  if (!tag) {
    return [...projects];
  }
  const normalized = tag.trim().toLowerCase();
  if (!normalized) {
    return [...projects];
  }
  return projects.filter((project) =>
    project.technologies.some((item) => item.trim().toLowerCase() === normalized)
  );
}

export function computeScrollProgress(
  scrollY: number,
  scrollHeight: number,
  innerHeight: number
): number {
  const scrollable = scrollHeight - innerHeight;
  if (!Number.isFinite(scrollY) || !Number.isFinite(scrollable) || scrollable <= 0) {
    return 0;
  }
  const raw = scrollY / scrollable;
  if (raw <= 0) return 0;
  if (raw >= 1) return 1;
  return raw;
}

export function isSafeExternalUrl(url: string | undefined): url is string {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export interface SectionMeasurement {
  id: NavSectionId;
  top: number;
  bottom: number;
}

export function resolveActiveSection(
  measurements: readonly SectionMeasurement[],
  scrollOffset: number,
  fallback: NavSectionId = 'home'
): NavSectionId {
  if (measurements.length === 0) {
    return fallback;
  }

  for (const section of measurements) {
    if (scrollOffset >= section.top && scrollOffset < section.bottom) {
      return section.id;
    }
  }

  const first = measurements[0];
  const last = measurements[measurements.length - 1];
  if (scrollOffset < first.top) {
    return first.id;
  }
  if (scrollOffset >= last.bottom) {
    return last.id;
  }
  return fallback;
}

export function mapActiveNavId(sectionId: NavSectionId): NavSectionId {
  return sectionId === 'contact' ? 'contact' : sectionId;
}

export function clampPointerOffset(value: number, limit = 1): number {
  if (!Number.isFinite(value)) {
    return 0;
  }
  if (value > limit) {
    return limit;
  }
  if (value < -limit) {
    return -limit;
  }
  return value === 0 ? 0 : value;
}

export function normalizePointerToNdc(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number }
): { x: number; y: number } {
  if (rect.width <= 0 || rect.height <= 0) {
    return { x: 0, y: 0 };
  }
  const x = ((clientX - rect.left) / rect.width) * 2 - 1;
  const y = -(((clientY - rect.top) / rect.height) * 2 - 1);
  return {
    x: clampPointerOffset(x, 1),
    y: clampPointerOffset(y, 1),
  };
}

export function stepInterestIndex(
  currentIndex: number,
  delta: number,
  total: number
): number {
  if (total <= 0) {
    return 0;
  }
  const normalized = (currentIndex + delta) % total;
  return normalized < 0 ? normalized + total : normalized;
}

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  /** Hidden honeypot field — real users leave this empty. */
  website?: string;
}

export type ContactFormErrors = Partial<
  Record<'name' | 'email' | 'subject' | 'message', string>
>;

export function validateContactForm(
  values: ContactFormValues
): { valid: boolean; errors: ContactFormErrors; isSpam: boolean } {
  if ((values.website ?? '').trim().length > 0) {
    return { valid: false, errors: {}, isSpam: true };
  }

  const errors: ContactFormErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (subject.length < 3) {
    errors.subject = 'Please add a short subject (at least 3 characters).';
  }
  if (message.length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    isSpam: false,
  };
}

