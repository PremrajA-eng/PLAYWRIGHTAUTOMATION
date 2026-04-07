// @ts-check
import { chromium, defineConfig, devices } from '@playwright/test';

/**
 *@see https://playwright.dev/docs/test-configuration
 */
const config =({
  testDir: './tests',   // तुम्हाला जी फाइल रन करायची आहे त्या डायरेक्टरीचा पाथ इथे द्यायचा आहे. त्या फाइलमधील टेस्ट्स रन होतील.
  /* Run tests in files in parallel */
  timeout:40*1000, //हा टाइमआउट ग्लोबली लागू होतो.

  expect:{
    timeout:40*1000,   //हा टाइमआउट फक्त अपेक्षित (expect) असेल तेव्हाच लागू होईल.  Assertion validation sathi use honar
  }
,

use:{

  browser: chromium,
  headless: false        // open browser in headed mode
},

reporter : 'html',

});
module.exports=config

