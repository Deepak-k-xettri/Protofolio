import test from 'node:test';
import assert from 'node:assert/strict';
import {
  APPROACH_CONTENT,
  BRAND,
  CONTACT_CONTENT,
  INTERESTS_CONTENT,
  JOURNEY_CONTENT,
  PHILOSOPHY_CONTENT,
  PROJECTS_CONTENT,
} from '../data/content';
import {
  HARDWARE_EXPLORER,
  LINUX_SETUP_EXPLORER,
  SHOWCASE_PROJECTS,
  SOFTWARE_EXPLORER,
} from '../data/showcase';
import {
  clampPointerOffset,
  computeScrollProgress,
  filterProjectSlots,
  filterShowcaseByTag,
  filterShowcaseProjects,
  isSafeExternalUrl,
  normalizePointerToNdc,
  resolveActiveSection,
  stepInterestIndex,
  validateContactForm,
} from './portfolioLogic';

test('filterProjectSlots returns all slots for All category', () => {
  const result = filterProjectSlots(PROJECTS_CONTENT.slots, 'All');
  assert.equal(result.length, 4);
});

test('filterProjectSlots narrows slots by exact category', () => {
  const hardware = filterProjectSlots(PROJECTS_CONTENT.slots, 'Hardware');
  assert.equal(hardware.length, 1);
  assert.equal(hardware[0].id, 'slot-hardware');

  const software = filterProjectSlots(PROJECTS_CONTENT.slots, 'Software');
  assert.equal(software.length, 1);
  assert.equal(software[0].id, 'slot-software');
});

test('filterShowcaseProjects filters real projects by category', () => {
  assert.equal(filterShowcaseProjects(SHOWCASE_PROJECTS, 'All').length, 5);
  assert.equal(
    filterShowcaseProjects(SHOWCASE_PROJECTS, 'Software')[0].id,
    'deltax-python-mmc'
  );
  assert.equal(
    filterShowcaseProjects(SHOWCASE_PROJECTS, 'Experiments')[0].id,
    'nova-ai'
  );
  const webProjects = filterShowcaseProjects(SHOWCASE_PROJECTS, 'Web').map(
    (p) => p.id
  );
  assert.deepEqual(webProjects, [
    'swasthyasetu',
    'hamro-butwal',
    'mmc-education',
  ]);
});

test('filterShowcaseByTag matches technology tags case-insensitively', () => {
  assert.equal(filterShowcaseByTag(SHOWCASE_PROJECTS, null).length, 5);
  assert.equal(filterShowcaseByTag(SHOWCASE_PROJECTS, 'supabase').length, 3);
  assert.equal(filterShowcaseByTag(SHOWCASE_PROJECTS, 'PLpgSQL').length, 2);
  assert.equal(filterShowcaseByTag(SHOWCASE_PROJECTS, 'nonexistent').length, 0);
});

test('computeScrollProgress clamps cleanly to [0, 1]', () => {
  assert.equal(computeScrollProgress(0, 2000, 1000), 0);
  assert.equal(computeScrollProgress(500, 2000, 1000), 0.5);
  assert.equal(computeScrollProgress(1500, 2000, 1000), 1);
  assert.equal(computeScrollProgress(-100, 2000, 1000), 0);
  assert.equal(computeScrollProgress(200, 800, 1000), 0);
});

test('isSafeExternalUrl allows only http/https URLs', () => {
  assert.equal(isSafeExternalUrl('https://github.com/example'), true);
  assert.equal(isSafeExternalUrl('http://example.com'), true);
  assert.equal(isSafeExternalUrl('javascript:alert(1)'), false);
  assert.equal(isSafeExternalUrl('data:text/html,<script>alert(1)</script>'), false);
  assert.equal(isSafeExternalUrl('/relative/path'), false);
  assert.equal(isSafeExternalUrl(undefined), false);
});

test('validateContactForm validates required fields and flags honeypot spam', () => {
  const empty = validateContactForm({ name: '', email: '', subject: '', message: '' });
  assert.equal(empty.valid, false);
  assert.ok(empty.errors.name);
  assert.ok(empty.errors.email);
  assert.ok(empty.errors.subject);
  assert.ok(empty.errors.message);

  const spam = validateContactForm({
    name: 'Bot',
    email: 'bot@example.com',
    subject: 'Hi',
    message: 'Long enough spam message here',
    website: 'https://spam.invalid',
  });
  assert.equal(spam.valid, false);
  assert.equal(spam.isSpam, true);

  const good = validateContactForm({
    name: 'Alex',
    email: 'alex@example.com',
    subject: 'Collaboration',
    message: 'Would love to collaborate on a project together!',
  });
  assert.equal(good.valid, true);
  assert.equal(good.isSpam, false);
});

test('resolveActiveSection identifies current section from scroll offset', () => {
  const sections = [
    { id: 'home' as const, top: 0, bottom: 900 },
    { id: 'about' as const, top: 900, bottom: 1600 },
    { id: 'interests' as const, top: 1600, bottom: 2600 },
    { id: 'contact' as const, top: 2600, bottom: 3200 },
  ];

  assert.equal(resolveActiveSection(sections, 0), 'home');
  assert.equal(resolveActiveSection(sections, 1200), 'about');
  assert.equal(resolveActiveSection(sections, 2599), 'interests');
  assert.equal(resolveActiveSection(sections, 4000), 'contact');
  assert.equal(resolveActiveSection(sections, -50), 'home');
});

test('normalizePointerToNdc maps bounds and clamps outside pointer values', () => {
  const rect = { left: 100, top: 50, width: 400, height: 200 };
  assert.deepEqual(normalizePointerToNdc(300, 150, rect), { x: 0, y: 0 });
  assert.deepEqual(normalizePointerToNdc(100, 50, rect), { x: -1, y: 1 });
  assert.deepEqual(normalizePointerToNdc(900, 900, rect), { x: 1, y: -1 });
  assert.deepEqual(normalizePointerToNdc(200, 100, { left: 0, top: 0, width: 0, height: 0 }), {
    x: 0,
    y: 0,
  });
  assert.equal(clampPointerOffset(Number.NaN), 0);
});

test('stepInterestIndex wraps cleanly forward and backward', () => {
  assert.equal(stepInterestIndex(0, 1, 5), 1);
  assert.equal(stepInterestIndex(4, 1, 5), 0);
  assert.equal(stepInterestIndex(0, -1, 5), 4);
  assert.equal(stepInterestIndex(2, -1, 5), 1);
  assert.equal(stepInterestIndex(0, 1, 0), 0);
});

test('Data preserves authentic content, safe social links, and no exposed phone numbers', () => {
  assert.equal(INTERESTS_CONTENT.items.length, 6);
  assert.equal(APPROACH_CONTENT.principles.length, 6);
  assert.equal(JOURNEY_CONTENT.stages.length, 3);
  assert.equal(JOURNEY_CONTENT.goals.length, 6);
  assert.equal(CONTACT_CONTENT.channels.length, 4);
  assert.equal(HARDWARE_EXPLORER.topics.length, 7);
  assert.equal(SOFTWARE_EXPLORER.topics.length, 9);
  assert.equal(PHILOSOPHY_CONTENT.heading, '"Scatter happiness and love all over."');
  assert.equal(BRAND.philosophyQuote, '"Scatter happiness and love all over."');
  assert.ok(HARDWARE_EXPLORER.everydaySetup.some((s) => s.value === 'Lenovo ThinkPad T470'));
  assert.ok(HARDWARE_EXPLORER.everydaySetup.some((s) => s.value === 'CMF Phone 1 by Nothing'));
  assert.ok(SOFTWARE_EXPLORER.tools.includes('VS Code'));
  assert.ok(SOFTWARE_EXPLORER.tools.includes('CMake'));

  // All 4 configured social URLs must be safe https URLs; WhatsApp must not be present.
  assert.equal(
    CONTACT_CONTENT.channels.some((c) => c.id === 'whatsapp'),
    false
  );
  for (const channel of CONTACT_CONTENT.channels) {
    assert.ok(channel.url);
    assert.equal(isSafeExternalUrl(channel.url), true);
    assert.ok(!/\+?\d{10,}/.test(channel.handlePlaceholder));
    assert.ok(!/\+?\d{10,}/.test(channel.detailMessage));
  }

  // All 5 website projects must have safe https repository and live website URLs plus verified roles.
  assert.equal(SHOWCASE_PROJECTS.length, 5);
  const expectedRoles = new Map([
    ['deltax-python-mmc', 'Developer'],
    ['nova-ai', 'Developer'],
    ['swasthyasetu', 'Developer'],
    ['hamro-butwal', 'Team Leader and Developer'],
    ['mmc-education', 'Developer'],
  ]);
  for (const project of SHOWCASE_PROJECTS) {
    assert.ok(project.githubUrl);
    assert.equal(isSafeExternalUrl(project.githubUrl), true);
    assert.ok(project.liveUrl);
    assert.equal(isSafeExternalUrl(project.liveUrl), true);
    assert.equal(project.role, expectedRoles.get(project.id));
  }
  const hamro = SHOWCASE_PROJECTS.find((p) => p.id === 'hamro-butwal');
  assert.equal(hamro?.team, 'Team MMC');

  // Verify dedicated Linux Setup showcase contains exact hardware/software/customization info.
  assert.equal(LINUX_SETUP_EXPLORER.title, 'My Linux Setup');
  assert.ok(LINUX_SETUP_EXPLORER.hardwareSpecs.some((s) => s.value === 'Intel HD Graphics 520'));
  assert.ok(LINUX_SETUP_EXPLORER.softwareStack.some((s) => s.value === 'Kitty'));
  assert.ok(LINUX_SETUP_EXPLORER.softwareStack.some((s) => s.value === 'Yazi'));
  assert.ok(LINUX_SETUP_EXPLORER.softwareStack.some((s) => s.value === 'Rofi'));
  assert.ok(LINUX_SETUP_EXPLORER.softwareStack.some((s) => s.value === 'GTKLock'));
  assert.equal(LINUX_SETUP_EXPLORER.screenshotSlots.length, 4);
});
