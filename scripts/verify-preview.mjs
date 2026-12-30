import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';

const scenarios = [
  { name: 'Bloqueo explícito', variables: { SITE_NOINDEX: 'true', VERCEL_ENV: 'production' } },
  { name: 'Vercel Preview', variables: { SITE_NOINDEX: 'false', VERCEL_ENV: 'preview' } },
];

for (const scenario of scenarios) {
  const output = execFileSync(
    process.execPath,
    ['node_modules/astro/bin/astro.mjs', 'build', '--outDir', 'dist-preview'],
    { env: { ...process.env, ...scenario.variables }, encoding: 'utf8' },
  );
  assert.ok(output.includes('Complete!'));
  for (const file of ['index.html', 'contacto/index.html']) {
    const html = readFileSync(`dist-preview/${file}`, 'utf8');
    assert.match(html, /name="robots" content="noindex, follow"/);
    assert.match(html, /rel="canonical" href="https:\/\/inocuar-blond.vercel.app\//);
  }
  const robots = readFileSync('dist-preview/robots.txt', 'utf8');
  assert.ok(!robots.includes('Sitemap:'));
  assert.ok(robots.includes('Allow: /'));
  assert.ok(!readdirSync('dist-preview').some((file) => file.startsWith('sitemap')));
  console.log(`${scenario.name}: noindex y exclusión del sitemap verificados.`);
}
