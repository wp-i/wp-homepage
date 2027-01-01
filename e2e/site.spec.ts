import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => page.goto('/'));

test('renders the redesigned portfolio contract', async ({ page }) => {
  await expect(page.getByRole('heading', { level: 1, name: '做有用的软件' })).toBeVisible();
  const nav = page.getByRole('navigation', { name: '主要导航' });
  await expect(nav.getByRole('link', { name: '作品' })).toHaveAttribute('href', '#work');
  await expect(page.locator('#contact, a[href="#contact"]')).toHaveCount(0);
  const projects = page.locator('#work article');
  await expect(projects).toHaveCount(5);
  await expect(projects.locator('h3')).toHaveText(['tft-trait-atlas', 'ai昨日', 'Task Board', 'Reelink', 'comment-vision-claw']);
  await expect(page.getByRole('heading', { name: /精选作品|更多项目/ })).toHaveCount(0);
  for (const title of ['tft-trait-atlas', 'comment-vision-claw',
    'Task Board', 'Reelink', 'ai昨日']) {
    await expect(page.getByRole('heading', { level: 3, name: title })).toBeVisible();
  }
  const board = page.locator('#swordshield-notes');
  await expect(board.getByText('任务板', { exact: true })).toBeVisible();
  await expect(board.getByText('0.2.0 · 可从源码构建', { exact: true })).toBeVisible();
  await expect(board).toContainText('Alt+E');
  await expect(board.getByRole('group', { name: 'Task Board 相关链接' }).getByRole('link')).toHaveCount(2);
  await expect(board).not.toContainText('剑盾');
  const reelink = page.locator('#reelink');
  await expect(reelink.getByText('0.2.6 · 可从源码构建', { exact: true })).toBeVisible();
  await expect(reelink).toContainText('Alt+Q');
  await expect(reelink).toContainText('勾选「登录后启用」');
  await expect(reelink).toContainText('批量加前缀或后缀');
  await expect(reelink).toContainText('重启后仍可撤销');
  await expect(page.locator('#nodestitch, #autoForge, #webart, #work a[href*="/webArt"]')).toHaveCount(0);
});

test('opens ai昨日 from the current and previous project links', async ({ page }) => {
  const item = page.locator('#ai-yesterday');
  await expect(item.getByRole('heading', { name: 'ai昨日', exact: true })).toHaveCount(1);
  await expect(item.getByRole('link', { name: '浏览网站' })).toHaveAttribute('href', 'https://ai-yesterday.wp9617.chatgpt.site/');
  await expect(item.getByRole('link', { name: 'GitHub 源码' })).toHaveAttribute('href', 'https://github.com/wp-i/ai-yesterday');
  for (const id of ['ai-now', 'ai-yesterday']) {
    await page.goto('/#' + id);
    await expect(item.getByRole('heading')).toBeInViewport();
  }
});

test('keeps every external link safe', async ({ page }) => {
  await expect(page.locator('#work details, #tft-trait-atlas img')).toHaveCount(0);
  await expect(page.locator('#work article[data-platform="windows"]')).toHaveCount(2);
  for (const slug of ['swordshield-notes', 'reelink']) {
    const project = page.locator(`#${slug}`);
    await project.scrollIntoViewIfNeeded();
    const icon = project.locator('h3 img');
    await expect(icon).toHaveCount(1);
    await expect(icon).toHaveAttribute('alt', '');
    await expect.poll(() => icon.evaluate((node) => node instanceof HTMLImageElement && node.complete && node.naturalWidth > 0)).toBe(true);
    await expect(icon).toHaveCSS('width', '28px');
    await expect(icon).toHaveCSS('height', '28px');
    const actions = project.getByRole('link');
    await expect(actions).toHaveText(['GitHub 源码', '获取与使用']);
    await expect(actions.first()).toHaveAttribute('href', `https://github.com/wp-i/${slug}`);
    const layout = await project.evaluate((node) => {
      const image = node.querySelector('h3 img')!.getBoundingClientRect();
      const title = node.querySelector('h3 > span')!.getBoundingClientRect();
      const links = Array.from(node.querySelectorAll('a')).map((link) => link.getBoundingClientRect());
      const narrow = window.matchMedia('(max-width:64rem)').matches;
      return {
        titleAligned: Math.abs(image.top - title.top) <= 1 && title.left >= image.right,
        equalActions: Math.abs(links[0].width - links[1].width) <= 1 && Math.abs(links[0].height - links[1].height) <= 1,
        actionsAligned: narrow ? Math.abs(links[0].top - links[1].top) <= 1 : Math.abs(links[0].left - links[1].left) <= 1,
      };
    });
    expect(layout).toEqual({ titleAligned: true, equalActions: true, actionsAligned: true });
  }
  const links = page.locator('a[target="_blank"]');
  expect(await links.count()).toBeGreaterThan(5);
  for (const link of await links.all()) {
    await expect(link).toHaveAttribute('href', /^https:\/\//);
    await expect(link).toHaveAttribute('rel', /(?:^|\s)noreferrer(?:\s|$)/);
  }
  await expect(page.locator('a a')).toHaveCount(0);
});

test('opens the TFT tool lazily and restores focus on Escape', async ({ page }) => {
  await page.route('https://wp-i.github.io/tft-trait-atlas/**', (route) =>
    route.fulfill({ body: '<!doctype html><title>stub</title>', contentType: 'text/html' }));
  await page.reload();
  const trigger = page.getByRole('button', { name: '页内体验' });
  const dialog = page.getByRole('dialog', { name: '羁绊天梯在线体验' });
  await expect(page.getByTitle('羁绊天梯解算器')).toHaveCount(0);
  await trigger.click();
  await expect(dialog).toBeVisible();
  await expect(dialog.getByTitle('羁绊天梯解算器')).toHaveAttribute(
    'src', 'https://wp-i.github.io/tft-trait-atlas/');
  await expect(page.locator('html')).toHaveCSS('overflow-y', 'hidden');
  await expect(dialog).toHaveCSS('overflow-y', 'hidden');
  expect(await dialog.evaluate((node) => node.scrollHeight - node.clientHeight)).toBeLessThanOrEqual(1);
  expect(await dialog.evaluate((node) => node.scrollWidth - node.clientWidth)).toBeLessThanOrEqual(1);
  await expect(dialog.getByText('羁绊天梯', { exact: true })).toHaveCSS('font-size', '12px');
  await page.keyboard.press('Escape');
  await expect(page.getByTitle('羁绊天梯解算器')).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await expect(page.locator('html')).not.toHaveCSS('overflow-y', 'hidden');
});

test('supports keyboard entry, focus, and bounded layout', async ({ browserName, page }) => {
  const skip = page.getByRole('link', { name: '跳到主要内容' });
  if (browserName === 'webkit') await skip.focus(); else await page.keyboard.press('Tab');
  await expect(skip).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main-content')).toBeFocused();
  const link = page.getByRole('link', { name: '打开解算器', exact: true });
  await link.focus();
  expect(await link.evaluate((node) => getComputedStyle(node).outlineStyle)).not.toBe('none');
  const shell = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    linksInside: Array.from(document.querySelectorAll('a')).every((item) => {
      if (!(item instanceof HTMLAnchorElement)) return true;
      const box = item.getBoundingClientRect();
      return box.width === 0 || (box.left >= -1 && box.right <= document.documentElement.clientWidth + 1);
    }),
  }));
  expect(shell.overflow).toBeLessThanOrEqual(1);
  expect(shell.linksInside).toBe(true);
});

test('keeps content and canvas static with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  const visual = page.locator('[data-hero-visual]');
  const canvas = page.locator('[data-kinetic-canvas]');
  await expect(visual).toHaveAttribute('data-motion-state', 'static');
  await expect(page.locator('#work article').first()).toHaveCSS('opacity', '1');
  await page.waitForTimeout(120);
  const frame = await canvas.evaluate((node) => node instanceof HTMLCanvasElement ? node.toDataURL() : '');
  await page.waitForTimeout(220);
  expect(await canvas.evaluate((node) => node instanceof HTMLCanvasElement ? node.toDataURL() : '')).toBe(frame);
});

test('has no console errors and captures review viewports', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
  await page.reload();
  for (const project of await page.locator('#work article').all()) {
    await project.scrollIntoViewIfNeeded();
    await expect(project).toHaveCSS('opacity', '1');
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  if (['chrome-1280x720', 'mobile-chrome-360x800'].includes(testInfo.project.name)) {
    await page.screenshot({ fullPage: true, path: `artifacts/redesign-${testInfo.project.name}.png` });
  }
  await page.waitForLoadState('networkidle');
  expect(errors).toEqual([]);
});
