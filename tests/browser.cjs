// Serves docs/ on a free local port and opens it in headless Chromium.
const fs = require('fs'),
  http = require('http'),
  path = require('path');
const { chromium } = require('playwright');

const root = path.join(__dirname, '..'),
  docs = path.join(root, 'docs');
const types = {
  html: 'text/html',
  js: 'text/javascript',
  css: 'text/css',
  json: 'application/json',
  md: 'text/markdown',
  woff2: 'font/woff2',
  txt: 'text/plain',
};

// Addresses of the lessons that are written in full, such as m11-l2.
exports.lessons = () =>
  JSON.parse(fs.readFileSync(path.join(docs, 'course.json'), 'utf8')).modules.flatMap((m, i) =>
    m.lessons.flatMap((l, j) => (l.file ? [`m${i + 1}-l${j + 1}`] : [])),
  );

// The page loads three Google fonts. The tests take the same fonts from npm, so text has its real width without a network.
function fonts() {
  const families = [
    ['Source Sans 3', 'source-sans-3', [400, 600, 700]],
    ['Source Serif 4', 'source-serif-4', [700, 800]],
    ['Source Code Pro', 'source-code-pro', [500, 600]],
  ];
  const ranges = {
    latin: 'U+0000-00FF,U+2000-206F,U+20AC,U+2122,U+2191,U+2193',
    'latin-ext': 'U+0100-02BA,U+1E00-1E9F,U+20A0-20AB,U+20AD-20C0',
    greek: 'U+0370-03FF',
  };
  let css = '';
  for (const [name, dir, weights] of families)
    for (const weight of weights)
      for (const subset in ranges) {
        const file = path.join(root, `node_modules/@fontsource/${dir}/files/${dir}-${subset}-${weight}-normal.woff2`);
        if (fs.existsSync(file))
          css += `@font-face{font-family:'${name}';font-weight:${weight};src:url(data:font/woff2;base64,${fs.readFileSync(file, 'base64')}) format('woff2');unicode-range:${ranges[subset]}}`;
      }
  return css;
}

// open(options, run): run gets the page, a go(route) function and the list of problems found so far.
exports.open = async (options, run) => {
  const problems = [];
  const server = http.createServer((request, response) => {
    const file = path.join(docs, decodeURIComponent(request.url.split('?')[0]).replace(/\/$/, '/index.html'));
    if (!file.startsWith(docs) || !fs.existsSync(file)) {
      problems.push('missing file ' + request.url);
      response.writeHead(404);
      return response.end();
    }
    response.writeHead(200, { 'content-type': types[file.split('.').pop()] });
    response.end(fs.readFileSync(file));
  });
  await new Promise(done => server.listen(0, '127.0.0.1', done));
  const browser = await chromium.launch();
  try {
    const page = await (await browser.newContext(options)).newPage(),
      css = fonts();
    page.on('pageerror', e => problems.push('page error: ' + e.message));
    page.on('console', m => m.type() === 'error' && problems.push('console: ' + m.text()));
    await page.route(/fonts\.googleapis\.com/, r => r.fulfill({ contentType: 'text/css', body: css }));
    const go = async route => {
      await page.goto('about:blank');
      await page.goto(`http://127.0.0.1:${server.address().port}/#${route}`);
      await page.waitForSelector('#prog b', { state: 'attached', timeout: 8000 });
      await page.waitForTimeout(250);
    };
    await run(page, go, problems);
  } finally {
    await browser.close();
    server.close();
  }
  return problems;
};

// Prints one line per item and makes the process fail if any item has a problem.
exports.report = (name, problems) => {
  console.log(problems.length ? 'FAIL' : 'ok  ', name, problems.join('; '));
  if (problems.length) process.exitCode = 1;
};
