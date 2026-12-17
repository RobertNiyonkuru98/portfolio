const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30000,
  retries: 0,
  reporter: [['list']],
  use: {
    baseURL: 'http://127.0.0.1:8089',
    screenshot: 'only-on-failure',
    trace: 'off',
  },
  webServer: {
    command: 'python -m http.server 8089 --bind 127.0.0.1',
    url: 'http://127.0.0.1:8089/index.html',
    reuseExistingServer: true,
    timeout: 20000,
  },
  projects: [{ name: 'chromium', use: { browserName: 'chromium' } }],
});
