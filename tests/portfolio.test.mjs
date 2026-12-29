import { strict as assert } from 'node:assert';
import { once } from 'node:events';
import { createServer } from 'node:http';
import { after, before, test } from 'node:test';
import next from 'next';

const app = next({ dev: false });
const server = createServer(app.getRequestHandler());
let origin;

before(async () => {
  await app.prepare();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  origin = 'http://127.0.0.1:' + server.address().port;
});

after(async () => {
  await new Promise((resolve) => server.close(resolve));
  await app.close();
});

async function page(route) {
  const response = await fetch(origin + route, { redirect: 'manual' });
  assert.equal(response.status, 200, route);
  return (await response.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
}

test('the home page and project list link to the same public work', async () => {
  for (const route of ['/', '/projects']) {
    const markup = await page(route);
    for (const url of [
      'https://diffci.com/contributors',
      'https://github.com/mantinedev/mantine/pull/9617',
      'https://momo-lens.etagbor.workers.dev/',
    ]) assert.ok(markup.includes('href="' + url + '"'), url);
    assert.doesNotMatch(markup, /5,000\+ materials|50\+ trusted suppliers/);
  }
});

test('contact offers real destinations without a fake submission', async () => {
  const markup = await page('/contact');
  assert.match(markup, /href="https:\/\/www.linkedin.com\/in\/emmanuel-tagbor-dev\/"/);
  assert.match(markup, /href="https:\/\/www.kemmatechnologies.com\/contact"/);
  assert.doesNotMatch(markup, /<form|Message Sent!/);
});

test('public writing and notes link to original sources', async () => {
  const writing = await page('/blog');
  const notes = await page('/til');
  assert.match(writing, /kemmatechnologies.com\/blog\/testing-the-behaviour-behind-the-fix/);
  assert.match(notes, /github.com\/pyrite-wiki\/pyrite\/pull\/3020/);
  assert.doesNotMatch(writing + notes, /Development Mode|placeholder|12 product teams/);
});

test('old writing URLs redirect locally and unknown pages still return 404', async () => {
  for (const slug of ['design-system-journey', 'building-performant-react-apps', 'typescript-patterns']) {
    const response = await fetch(origin + '/blog/' + slug, { redirect: 'manual' });
    assert.equal(response.status, 307);
    assert.equal(new URL(response.headers.get('location'), origin).href, origin + '/blog');
  }
  for (const route of ['/blog/missing', '/projects/missing']) {
    assert.equal((await fetch(origin + route)).status, 404);
  }
});
