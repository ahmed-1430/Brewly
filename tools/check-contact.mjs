import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { stripTypeScriptTypes } from 'node:module';
import test from 'node:test';

async function load(path) {
  const source = stripTypeScriptTypes(await readFile(new URL(path, import.meta.url), 'utf8'));
  return import(`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`);
}
const { validateContact } = await load('../src/lib/contact.ts');
const { readContactJson } = await load('../src/lib/contact-request.ts');
const valid = { name: 'Guest Name', email: 'guest@example.com', subject: 'General enquiry', message: 'Please tell me more about Brewly.', website: '' };

test('valid enquiry is trimmed and extra fields discarded', () => {
  assert.deepEqual(validateContact({ ...valid, name: '  Guest Name  ', extra: 'discard' }).data, valid);
});
for (const [name, input] of [
  ['null', null], ['array', []], ['missing fields', {}], ['non-string field', { ...valid, name: 42 }],
  ['short name', { ...valid, name: 'a' }], ['long name', { ...valid, name: 'x'.repeat(101) }],
  ['invalid email', { ...valid, email: 'no-at-sign' }], ['multiple at signs', { ...valid, email: 'a@@example.com' }],
  ['long email', { ...valid, email: 'a'.repeat(250) + '@example.com' }],
  ['unlisted subject', { ...valid, subject: 'fake' }], ['blank message', { ...valid, message: '   ' }],
  ['long message', { ...valid, message: 'x'.repeat(3001) }], ['honeypot', { ...valid, website: 'https://spam.invalid' }],
]) test(`validator rejects ${name}`, () => assert.ok(validateContact(input).error));

const request = (body, headers = { 'Content-Type': 'application/json' }) => new Request('https://brewly.invalid/api/contact', { method: 'POST', body, headers });
test('JSON request is read', async () => assert.deepEqual((await readContactJson(request(JSON.stringify(valid)))).data, valid));
test('invalid JSON is rejected', async () => assert.equal((await readContactJson(request('{'))).status, 400));
test('non-JSON body is rejected', async () => assert.equal((await readContactJson(request('hello', { 'Content-Type': 'text/plain' }))).status, 415));
test('oversized declared body is rejected', async () => assert.equal((await readContactJson(request('{}', { 'Content-Type': 'application/json', 'Content-Length': '17000' }))).status, 413));
test('oversized actual body is rejected without Content-Length', async () => assert.equal((await readContactJson(request('x'.repeat(16001)))).status, 413));
test('byte limit includes multibyte characters', async () => assert.equal((await readContactJson(request(JSON.stringify('é'.repeat(8100))))).status, 413));
test('malformed UTF-8 is rejected', async () => assert.equal((await readContactJson(request(new Uint8Array([0xc3, 0x28])))).status, 400));
