// Looks for content that sticks out sideways, on every step and lab: node tests/overflow.cjs [1536 1200 700 375]
const { open, lessons, report } = require('./browser.cjs');
const widths = process.argv.slice(2).length ? process.argv.slice(2).map(Number) : [1536, 1200, 700, 375];

(async () => {
  for (const width of widths) {
    await open({ viewport: { width, height: 820 }, hasTouch: width < 900 }, async (page, go, problems) => {
      const check = async (bad, where) => {
        const found = await page.evaluate(() => {
          const outside = [...document.querySelectorAll('main *,header *,#side *')].filter(
            e =>
              e.offsetParent &&
              e.getBoundingClientRect().right > innerWidth + 1 &&
              !e.closest('.scroll,pre,.katex,.shelf,svg'),
          );
          return outside
            .slice(0, 3)
            .map(e => `${e.tagName} "${e.textContent.slice(0, 30)}"`)
            .concat(document.documentElement.scrollWidth > innerWidth ? ['the page scrolls sideways'] : []);
        });
        if (found.length) bad.push(`${where}: ${found.join(', ')}`);
      };
      const written = lessons(),
        bad = [];
      for (const id of written) {
        await go(id);
        for (let step = 1; step <= 10; step++) {
          await check(bad, `${id} step ${step}`);
          if (step < 10) {
            await page.click('#next');
            await page.waitForTimeout(60);
          }
        }
        await page.click('#lab');
        await page.waitForTimeout(150);
        await check(bad, id + ' lab');
      }
      for (const route of ['course', 'reading-room', 'm4-l1']) {
        await go(route);
        await check(bad, route);
      }
      report(`${width} px wide, ${written.length} lessons and 3 other pages`, bad.concat(problems.splice(0)));
    });
  }
})();
