// @ts-check
import { defineConfig, devices } from '@playwright/test';
//const {devices} = require ('@playwright/test');
const config = {
  testDir: './tests',
  testMatch: '**/*.spec.js',
  retries:0,
  timeout: 40 * 1000,

 expect: { 
  timeout: 40 * 1000,
  
  },
 reporter : 'html',
  use: {
    browserName : 'chromium',
    headless : false,
    screenshot : 'on', 
    trace: 'retain-on-failure',
    actionTimeout: 10 * 1000,
    navigationTimeout:30 * 1000,
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
   
  },


  
};

