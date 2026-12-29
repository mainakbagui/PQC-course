// Builds curriculum.md, the whole course as one Markdown file, from docs/course.json and docs/lessons/.
// Formulas are written in the form that GitHub displays most reliably: $`...`$ within a line, and math code blocks.
// `node tools/curriculum.mjs --tagged FILE` writes FILE instead, with plain $...$ formulas and XML-style section tags.
import fs from 'fs';
import { fileURLToPath } from 'url';
process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const C = JSON.parse(fs.readFileSync('docs/course.json'));
const written = C.modules
  .map((m, i) => {
    const n = m.lessons.flatMap((l, j) => (l.file ? [j + 1] : []));
    return n.length ? `Module ${i + 1}, Lesson${n.length > 1 ? `s ${n[0]} to ${n.at(-1)}` : ` ${n[0]}`}` : '';
  })
  .filter(Boolean)
  .join(', and ');
let o = '# ' + C.title + '\n\n';
o +=
  'Self-paced curriculum: 13 modules, 80 lessons, one Reading Room. The status of standards was checked on ' +
  C.updated +
  `.\n\n**Contents:** Part 1, Syllabus Tree. Part 2, Reading Room. Part 3, Full Lessons (${written}). The interactive course page adds an animated scene for every step and a hands-on lab for every full lesson.\n\n---\n\n# Part 1: Syllabus Tree\n\n## Course overview\n\n| Module | Title | Lessons | What it adds |\n|---|---|---|---|\n`;
C.modules.forEach((m, i) => (o += `| ${i + 1} | ${m.title} | ${m.lessons.length} | ${m.goal} |\n`));
o += `| | **Total** | **${C.modules.reduce((a, m) => a + m.lessons.length, 0)}** | |\n\n**Progression in four stages**\n\n`;
C.stages.forEach((t, i) => {
  const n = t.modules.reduce((a, m) => a + C.modules[m - 1].lessons.length, 0);
  o += `${i + 1}. **${t.title}** (Modules ${t.modules[0]} to ${t.modules.at(-1)}, ${n} lessons). ${t.gain}\n`;
});
o += '\n';
C.modules.forEach((m, i) => {
  o += `<module id="${i + 1}">\n\n## Module ${i + 1}: ${m.title} (${m.lessons.length} lessons)\n\n`;
  m.lessons.forEach(
    (l, j) =>
      (o += `- [ ] <a id="lesson-${i + 1}-${j + 1}"></a>**${i + 1}.${j + 1} ${l.title}**${l.file ? ` *([full lesson in Part 3](#full-${i + 1}-${j + 1}))*` : ''}\n  *Objective:* ${l.objective}\n`),
  );
  o += '\n</module>\n\n';
});
o += '---\n\n# Part 2: Reading Room\n\n## Cryptography & PQC Books Worth Reading\n\n';
const T = p => {
  const [a, b] = p.split('.');
  return `[${p} ${C.modules[a - 1].lessons[b - 1].title}](#lesson-${a}-${b})`;
};
C.reading.forEach((t, i) => {
  o += `<track id="${i + 1}">\n\n### Track ${i + 1}: ${t.track} (${t.sub})\n\n`;
  t.books.forEach(
    b =>
      (o += `#### ${b.title}\n\n- **Author(s), edition:** ${b.by}. ${b.edition}.\n- **Track badge:** *${t.track}*\n- **Why it matters:** ${b.why}\n- **Paired lessons:** ${b.pair.map(T).join('; ')}\n\n`),
  );
  o += '</track>\n\n';
});
o +=
  '**Note.** The title *Lattice-Based Cryptography* usually refers to the chapter by Daniele Micciancio and Oded Regev in *Post-Quantum Cryptography* (2009), listed above.\n\n---\n\n# Part 3: Full Lessons\n\n';
const K = [
    'Real-World Hook / Scenario',
    'Initial System State',
    'Data Flow & Cryptographic Operations',
    'Trust Boundaries & Security Properties',
    'Threat Model Introduction',
    'Attack Mechanism & Exploitation',
    'Failure Mode Analysis',
    'Mathematical Defense Foundation',
    'Engineering Implementation & Standards',
    'Interactive Case Study & Knowledge Check',
  ],
  G = [
    'scenario',
    'initial_state',
    'data_flow',
    'trust_boundaries',
    'threat_model',
    'attack_mechanism',
    'failure_mode',
    'defense_mathematics',
    'defense_engineering',
    'knowledge_check',
  ];
C.modules.forEach((m, i) =>
  m.lessons.forEach((l, j) => {
    if (!l.file) return;
    const t = fs.readFileSync('docs/' + l.file, 'utf8'),
      s = JSON.parse(t.match(/```scene\n([\s\S]*?)\n```/)[1]);
    if (s.steps.length !== 10) throw l.file;
    const parts = t
      .replace(/```scene[\s\S]*?```/, '')
      .split(/^## Step \d+: /m)
      .slice(1);
    if (parts.length !== 10) throw l.file + parts.length;
    o += `<lesson id="${i + 1}.${j + 1}">\n\n<a id="full-${i + 1}-${j + 1}"></a>\n\n## Lesson ${i + 1}.${j + 1}: ${l.title}\n\n*${s.level}, about ${s.min} minutes.* ${l.objective}\n\n`;
    parts.forEach((p, k) => {
      const n = p.indexOf('\n');
      o += `<step_${k + 1} type="${G[k]}">\n\n### Step ${k + 1} — ${K[k]}\n\n**${p.slice(0, n)}${/[?!]$/.test(p.slice(0, n)) ? '' : '.'}**\n\n> *Diagram:* ${s.steps[k].cap}\n\n${p
        .slice(n)
        .trimStart()
        .replace(
          /^<button data-lab[^>]*>(?:Open the lab: )?([^<]*)<\/button>$/m,
          (_, t) =>
            `> *Hands-on lab on the course page:* ${t[0].toLowerCase() + t.slice(1)}${/[?!]$/.test(t) ? '' : '.'}`,
        )
        .replace(/^### /gm, '#### ')
        .replace(
          '<summary>Click to reveal answer</summary>',
          '<summary><strong>[Click to reveal answer]</strong></summary>',
        )
        .trimEnd()}\n\n</step_${k + 1}>\n\n`;
    });
    o += '</lesson>\n\n---\n\n';
  }),
);

const tagged = `<response>\n\n${o}**Which module would you like me to expand next?**\n\n</response>\n`;

// GitHub writes < > & twice escaped into a line formula, refuses \operatorname, and shows a math block inside <details> as code.
const inline = f => {
  const t = f
    .replace(
      /\\begin\{smallmatrix\}(.*?)&(.*?)\\\\(.*?)&(.*?)\\end\{smallmatrix\}/g,
      (_, a, b, c, d) => `{${a.trim()} \\atop ${c.trim()}}\\ {${b.trim()} \\atop ${d.trim()}}`,
    )
    .replace(/ ?< ?/g, ' \\lt ')
    .replace(/ ?> ?/g, ' \\gt ');
  if (/[<>&`]/.test(t)) throw new Error('GitHub may not display ' + f);
  return '$`' + t + '`$';
};
const forGitHub = o
  .replace(/^<\/?(?:module|track|lesson|step_\d+)(?: [^>]*)?>\n\n/gm, '')
  .replace(/^<aside>\n([\s\S]*?)\n<\/aside>$/gm, (_, t) => t.trim().replace(/^/gm, '> ').replace(/^> $/gm, '>'))
  .replace(/(?:\n---\n)+\s*$/, '')
  .replace(/\\operatorname\{([^}]*)\}/g, '\\mathop{\\mathrm{$1}}')
  .replace(/<details>[\s\S]*?<\/details>/g, d =>
    d.replace(/\$\$([\s\S]+?)\$\$/g, (_, f) => `$\\displaystyle ${f.trim()}$`),
  )
  .split(/(```[\s\S]*?```|`[^`\n]*`)/)
  .map((t, i) =>
    i % 2 // code stays as it is
      ? t
      : t
          .replace(/\$\$([\s\S]+?)\$\$/g, (_, f) => '```math\n' + f.trim() + '\n```')
          .replace(/\$([^$\n]+)\$/g, (_, f) => inline(f)),
  )
  .join('');

if (process.argv[2] === '--tagged') fs.writeFileSync(process.argv[3], tagged);
else fs.writeFileSync('curriculum.md', forGitHub.trimEnd() + '\n');
console.log(o.length, (o.match(/^- \[ \] <a id="lesson-/gm) || []).length);
