// Puts the ten scenes of a lesson into one picture, to check them by eye: node tools/contact-sheet.cjs m11-l2 [sheet.png]
const { open } = require('../tests/browser.cjs');
const [, , id, file = `${id}.png`] = process.argv;
if (!id) {
  console.error('Name a lesson, for example: node tools/contact-sheet.cjs m11-l2');
  process.exit(1);
}

open({ viewport: { width: 1536, height: 820 } }, async (page, go) => {
  await go(id);
  await page.waitForSelector('.plate svg');
  const shots = [];
  for (let step = 1; step <= 10; step++) {
    await page.waitForTimeout(1200);
    shots.push((await (await page.$('.stage')).screenshot()).toString('base64'));
    await page.keyboard.press('ArrowRight');
  }
  const sheet = await page.context().newPage();
  await sheet.setContent(
    `<body style="margin:0;display:grid;grid-template-columns:1fr 1fr;gap:8px;background:#888">${shots.map(s => `<img style="width:100%" src="data:image/png;base64,${s}">`).join('')}`,
  );
  await sheet.waitForTimeout(300);
  await sheet.screenshot({ path: file, fullPage: true });
  console.log('wrote', file);
});
