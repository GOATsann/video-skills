// Checks every skill: frontmatter, sizes, links, and that its test requests exist. Run: node scripts/check.mjs
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const skillsDir = join(root, 'skills');
const MAX_SKILL_CHARS = 12_000;
const MAX_REFERENCE_CHARS = 12_000;
const problems = [];

const filesIn = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? filesIn(join(dir, e.name)) : [join(dir, e.name)]));

for (const { name } of readdirSync(skillsDir, { withFileTypes: true }).filter((e) => e.isDirectory())) {
  const dir = join(skillsDir, name);
  const say = (file, text) => problems.push(`${relative(root, file)}: ${text}`);
  const main = join(dir, 'SKILL.md');
  if (!existsSync(main)) {
    say(dir, 'has no SKILL.md');
    continue;
  }
  const head = /^---\nname: (.+)\ndescription: (.+)\n---\n/.exec(readFileSync(main, 'utf8'));
  if (!head) say(main, 'must start with a name line and a description line');
  else {
    if (head[1] !== name) say(main, `is named "${head[1]}", but its folder is "${name}"`);
    if (!/\b[Uu]se\b/.test(head[2])) say(main, 'the description does not say when to use the skill');
    if (head[2].length > 700) say(main, 'the description is over 700 characters');
  }
  const linked = new Set([main]);
  for (const file of filesIn(dir)) {
    const text = readFileSync(file, 'utf8');
    if (!file.endsWith('.md')) say(file, 'only Markdown files belong in a skill');
    if (text.length > (file === main ? MAX_SKILL_CHARS : MAX_REFERENCE_CHARS)) say(file, `is too long (${text.length} characters)`);
    for (const [, target] of text.matchAll(/\]\((?!https?:)([^)#]+)[^)]*\)/g)) {
      const to = resolve(dirname(file), target);
      if (!to.startsWith(dir + '/')) say(file, `links outside its folder: ${target}`);
      else if (!existsSync(to)) say(file, `links to a missing file: ${target}`);
      linked.add(to);
    }
  }
  for (const file of filesIn(dir)) if (!linked.has(file)) say(file, 'is not linked, so an agent will not find it');
  if (!existsSync(join(root, 'tests', `${name}.json`))) say(dir, `has no test requests (tests/${name}.json)`);
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('All skills are fine.');
