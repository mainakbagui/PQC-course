// Checks what the labs compute against the numbers in the lessons.
const fs = require('fs'),
  path = require('path'),
  crypto = require('crypto');
const { open, report } = require('./browser.cjs');

// labs.js carries its own SHA-256, because browsers offer one only on https pages
global.window = global;
const Labs = new Function(fs.readFileSync(path.join(__dirname, '../docs/labs.js'), 'utf8') + ';return Labs')();
const messages = ['', 'abc', 'a'.repeat(55), 'a'.repeat(56), 'a'.repeat(64), 'नमस्ते', 'x'.repeat(1000)];
report(
  'SHA-256',
  messages
    .filter(t => Labs.sha(t) !== crypto.createHash('sha256').update(t).digest('hex'))
    .map(t => `wrong hash for ${t.length} characters`),
);

open({ viewport: { width: 1536, height: 820 } }, async (page, go, problems) => {
  const text = s =>
    page.evaluate(q => [...document.querySelectorAll('.lab ' + q)].map(x => x.textContent).join(' | '), s);
  const slide = (s, v) =>
    page.evaluate(
      ([q, v]) => {
        const r = document.querySelector('.lab ' + q);
        r.value = v;
        r.dispatchEvent(new Event('input', { bubbles: true }));
      },
      [s, v],
    );
  const lab = async (id, run) => {
    const bad = problems.splice(0);
    await go(id);
    await page.waitForSelector('.prose>section');
    await page.evaluate(() => document.querySelector('[data-lab]').click());
    await page.waitForTimeout(250);
    await run(async (selector, expected) => {
      const got = await text(selector);
      if (!got.includes(expected)) bad.push(`${selector} shows "${got}", expected "${expected}"`);
    });
    report(id + ' lab', bad.concat(problems.splice(0)));
  };
  await lab('m11-l2', async expect => {
    await slide('#r', 0);
    await slide('#k', 12);
    await expect('output', 'Recovered e =');
  });
  await lab('m11-l3', async expect => {
    await expect('output', '33 other digests can be signed');
    await page.click('.lab #go');
    await expect('output', '#100” after 100 tries');
    await page.click('.lab #re');
    await expect('output', '0 other digests can be signed');
    await page.click('.lab #go');
    await expect('output', 'No forgery');
  });
  await lab('m11-l4', async expect => {
    await expect('output', 'Syndrome 111: flip position 7');
    await page.click('.lab [data-y="2"]');
    await expect('#n', 'outputs 1111 instead of 1010');
  });
  await lab('m11-l5', async expect => {
    await expect('output', 'x = (3, 2, 0, 6, 6, 0)');
    await expect('#n', 'P(x) = (3, 5)');
  });
  await lab('m11-l6', async expect => {
    for (const [k, d] of [
      [1, '0.899'],
      [3, '0.494'],
      [12, '0.145'],
    ]) {
      await slide('#k', k);
      await expect('output', d);
    }
  });
  await lab('m11-l7', async expect => expect('output', 'ROM bound meaningful, QROM bound vacuous'));
});
