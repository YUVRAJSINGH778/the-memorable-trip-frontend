import { defineConfig, devices } from '@playwright/test';

const PORT = Number(process.env.E2E_PORT || 4173);
const FULL_STACK = /full-stack\.spec\.js/;
// The full-stack test needs a running backend with a temporary database (see README)
const fullStackProject = process.env.E2E_FULL_STACK
  ? [{ name: 'full-stack', testMatch: FULL_STACK, use: { ...devices['Desktop Chrome'] } }]
  : [];

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : 4,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
  },
  webServer: {
    command: `npm run build && npm run preview -- --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    timeout: 180_000,
  },
  projects: [
    { name: 'chromium', testIgnore: FULL_STACK, use: { ...devices['Desktop Chrome'] } },
    // Recording a trace makes Firefox on Windows twice as slow, so long tests ran into the 30 second limit
    { name: 'firefox', testIgnore: FULL_STACK, timeout: 60_000, use: { ...devices['Desktop Firefox'], trace: 'off' } },
    { name: 'android', testIgnore: FULL_STACK, use: { ...devices['Pixel 7'] } },
    // iPhone screen size and touch in Chromium. This is not Safari.
    { name: 'iphone-size', testIgnore: FULL_STACK, use: { ...devices['iPhone SE'], browserName: 'chromium' } },
    ...fullStackProject,
  ],
});
