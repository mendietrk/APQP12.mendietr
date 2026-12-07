async function lanzarNavegador() {
  const puppeteer = require('puppeteer-core');

  if (process.env.VERCEL) {
    const chromium = require('@sparticuz/chromium');
    return puppeteer.launch({
      args: chromium.args,
      executablePath: await chromium.executablePath(),
      headless: true,
    });
  }

  return puppeteer.launch({
    executablePath: process.env.CHROME_PATH,
    headless: true,
  });
}

module.exports = { lanzarNavegador };
