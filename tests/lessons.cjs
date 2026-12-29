// Checks every written lesson on the study screen: node tests/lessons.cjs [m11-l2 ...]
const { open, lessons, report } = require('./browser.cjs');
const ids = process.argv.slice(2).length ? process.argv.slice(2) : lessons();

open({ viewport: { width: 1536, height: 820 } }, async (page, go, problems) => {
  const visible = () =>
    page.evaluate(() => [...document.querySelectorAll('.prose>section')].filter(s => !s.hidden).length);
  for (const id of ids) {
    const bad = problems.splice(0);
    await go(id);
    await page.waitForSelector('.prose>section');
    const found = await page.evaluate(() => {
      const count = s => document.querySelectorAll(s).length,
        text = document.querySelector('.prose').cloneNode(true);
      text.querySelectorAll('.katex,pre,code').forEach(x => x.remove());
      return {
        steps: count('.prose>section'),
        answers: count('.prose>section:last-of-type>details'),
        asides: count('.prose aside details'),
        openAnswers: count('.prose details[open]'),
        ticks: count('.prose [data-tick]'),
        labButtons: count('[data-lab]'),
        formulaErrors: count('.katex-error'),
        // a class name shared with KaTeX would let the page's styles into the formulas
        styledFormulas: [...document.querySelectorAll('.katex .text')].filter(
          x => getComputedStyle(x).padding !== '0px' || getComputedStyle(x).overflowY !== 'visible',
        ).length,
        rawMarkup: (text.textContent.match(/\$|@@|\*\*|\\\(|```/g) || []).length,
      };
    });
    const wanted = {
      steps: 10,
      answers: 1,
      asides: 2,
      openAnswers: 0,
      ticks: 4,
      labButtons: 1,
      formulaErrors: 0,
      styledFormulas: 0,
      rawMarkup: 0,
    };
    for (const k in wanted) if (found[k] !== wanted[k]) bad.push(`${k}: ${found[k]}, expected ${wanted[k]}`);
    // the arrow keys show one step at a time, each with a caption
    for (let i = 1; i <= 10; i++) {
      const [at, caption] = await page.evaluate(() => [
        document.querySelector('#at').textContent,
        document.querySelector('.cap').textContent,
      ]);
      if (!at.startsWith(`Step ${i} `) || (await visible()) !== 1 || !caption) bad.push(`step ${i} shows "${at}"`);
      await page.keyboard.press('ArrowRight');
    }
    // the lab opens from the text and closes again
    await page.evaluate(() => document.querySelector('[data-lab]').click());
    await page.waitForTimeout(150);
    if (!(await page.$('.lab h2'))) bad.push('the lab did not open');
    await page.click('#lab');
    await page.waitForTimeout(150);
    if (!(await page.$('.plate svg #objs'))) bad.push('the scene did not return');
    // the one-page view shows every step
    await page.click('#whole');
    if ((await visible()) !== 10) bad.push('the one-page view is incomplete');
    await page.click('#whole');
    // the self-check survives a reload
    await page.evaluate(() => document.querySelectorAll('.prose [data-tick]').forEach(x => x.click()));
    await page.waitForTimeout(100);
    const before = await page.textContent('#prog b');
    await go(id);
    const after = await page.textContent('#prog b');
    if (before !== after || after[0] === '0') bad.push(`progress went from ${before} to ${after}`);
    report(id, bad.concat(problems.splice(0)));
  }

  const bad = [];
  await go(ids[0]);
  await page.keyboard.press('Space');
  if (!/Play/.test(await page.textContent('#pause'))) bad.push('Space does not pause');
  await page.keyboard.press('r');
  if (!/Pause/.test(await page.textContent('#pause'))) bad.push('R does not replay');
  await page.click('#zoom');
  if (!/out/.test(await page.textContent('#zoom'))) bad.push('zoom');
  const width = () => page.evaluate(() => document.querySelector('.panel').offsetWidth),
    narrow = await width();
  await page.click('#wide');
  if ((await width()) <= narrow) bad.push('the text panel does not widen');
  await page.click('#theme');
  if ((await page.evaluate(() => document.documentElement.dataset.theme)) !== 'dark') bad.push('dark theme');
  await page.fill('#find', 'lattice');
  await page.waitForTimeout(150);
  const hits = await page.evaluate(() => [...document.querySelectorAll('#tree a')].filter(a => a.offsetParent).length);
  if (!hits || hits > 12) bad.push(`search found ${hits}`);
  await go('reading-room');
  await page.click('[data-f="3"]');
  const [cards, links] = await page.evaluate(() => [
    [...document.querySelectorAll('#shelf .card')].filter(a => a.offsetParent).length,
    [...document.querySelectorAll('#shelf .btn')].filter(a => !/^https:/.test(a.href)).length,
  ]);
  if (!cards) bad.push('the book filter shows nothing');
  if (links) bad.push(`${links} book links are not https`);
  report('controls, search and books', bad.concat(problems.splice(0)));
});
