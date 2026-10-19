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