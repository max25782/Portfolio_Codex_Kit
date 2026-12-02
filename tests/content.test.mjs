import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import ts from 'typescript';

async function loadContent(file) {
  const source = readFileSync(new URL('../src/content/' + file, import.meta.url), 'utf8');
  const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } });
  return import('data:text/javascript;base64,' + Buffer.from(outputText).toString('base64'));
}

const { projects } = await loadContent('projects.ts');
const { projectLinks, visibleLinks } = await loadContent('links.ts');

test('seven distinct, substantive cases with stable anchors', () => {
  assert.deepEqual(projects.map(({ slug }) => slug), ['alumincrm', 'finni', 'diana-myuri', 'adu-360', 'vr-house', 'warehouse', 'audio-guide']);
  for (const project of projects) {
    for (const field of ['name', 'title', 'tagline', 'role', 'status', 'summary', 'diagram']) assert.ok(project[field].trim(), project.slug + ' ' + field);
    assert.ok(project.stack.length > 0 && project.flow.length >= 3 && project.sections.length >= 3);
    assert.equal(new Set(project.sections.map(({ id }) => id)).size, project.sections.length);
    assert.ok(project.sections.every(({ id, title, paragraphs }) => /^[a-z-]+$/.test(id) && title && paragraphs.length && paragraphs.every(Boolean)));
  }
});

test('only approved and verified HTTPS links can render', () => {
  for (const slug of Object.keys(projectLinks)) assert.ok(projects.some((project) => project.slug === slug));
  const links = Object.values(projectLinks).flat();
  assert.deepEqual(visibleLinks(links).map(({ href }) => href), [
    'https://alumincrm.com/', 'https://www.pashkovsky-group.com/he', 'https://www.dianamyuri.com/',
  ]);
  const candidate = { href: 'https://example.test/', label: 'Pending', approved: true, verified: true };
  assert.deepEqual(visibleLinks([
    { ...candidate, approved: false }, { ...candidate, verified: false }, { ...candidate, href: 'javascript:alert(1)' },
  ]), []);
});

const { aluminMedia } = await loadContent('alumin-media.ts');

const { aduMedia } = await loadContent('adu-media.ts');
const { dianaMedia } = await loadContent('diana-media.ts');
const { finniMedia } = await loadContent('finni-media.ts');

test('public asset inventory matches reviewed case media', () => {
  const galleries = { alumincrm: aluminMedia, 'adu-360': aduMedia, 'diana-myuri': dianaMedia, finni: finniMedia };
  assert.deepEqual(readdirSync(new URL('../public/', import.meta.url)).sort(), ['alumincrm-dashboard-hero.webp', 'alumincrm-overview.webp', 'images', 'resume.pdf']);
  assert.deepEqual(readdirSync(new URL('../public/images/projects/', import.meta.url)).sort(), Object.keys(galleries).sort());
  for (const [slug, media] of Object.entries(galleries)) {
    const assets = new URL('../public/images/projects/' + slug + '/', import.meta.url);
    const images = Object.values(media).flat();
    const filenames = images.map(({ file }) => file + '.webp');
    assert.equal(new Set(filenames).size, filenames.length);
    assert.deepEqual(readdirSync(assets).sort(), filenames.sort());
    const project = projects.find((item) => item.slug === slug);
    assert.ok(filenames.includes(project.cardMedia.image + '.webp'));
    assert.ok(Object.keys(media).every((id) => project.sections.some((section) => section.id === id)));
    for (const { file, width, height, alt, caption } of images) {
      assert.ok(width > 0 && height > 0 && alt.trim() && caption.trim());
      assert.equal(readFileSync(new URL(file + '.webp', assets)).toString('ascii', 8, 12), 'WEBP');
    }
  }
});
