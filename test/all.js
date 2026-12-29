'use strict';

const assert = require('node:assert');
const { describe, it } = require('node:test');
const trimCharacters = require('../index');

const text = '<h1>What is Geostatistics?</h1> <script>var a = 1; b = 2;</script><style>p { color: red; }</style><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis tincidunt quam ut ligula ullamcorper interdum. Nulla malesuada purus tristique justo tristique, id posuere purus tristique. Pellentesque non magna ut libero elementum interdum vel vitae ante. Sed porta auctor urna eget venenatis. Mauris nec convallis metus. Sed at dui elit. Donec rhoncus justo neque, finibus commodo dui posuere ut. Maecenas in mi enim. Quisque maximus enim nunc.</p> <p>Donec eu ultricies ipsum. Fusce eget pellentesque urna. Vestibulum lacinia laoreet mi nec posuere. Duis vel elit elementum, scelerisque eros a, sodales eros. Praesent hendrerit neque velit, nec pretium ipsum finibus facilisis. Proin ultricies sem in sapien consectetur dictum.</p>';

describe('Test trim characters', () => {
  it('Trim Characters without breaking words', () => {
    const trimmedChar = trimCharacters(text, 70, false, '...');
    const expectedOutput = `What is Geostatistics? Lorem ipsum dolor sit amet, consectetur...`;

    assert.strictEqual(trimmedChar, expectedOutput);
  });

  it('Trim Characters with breaking words', () => {
    const trimmedChar = trimCharacters(text, 70, true, '...');
    const expectedOutput = `What is Geostatistics? Lorem ipsum dolor sit amet, consectetur adipisc...`;

    assert.strictEqual(trimmedChar, expectedOutput);
  });

  it('Keeps a space where block tags and line breaks were', () => {
    assert.strictEqual(trimCharacters('<p>one</p><p>two</p>', 20), 'one two');
    assert.strictEqual(trimCharacters('one<br>two', 20), 'one two');
  });

  it('Cuts a first word longer than the limit instead of returning nothing', () => {
    assert.strictEqual(trimCharacters('onetwothree four', 5, false, '...'), 'onetw...');
  });

  it('Does not leave a space before the ending', () => {
    assert.strictEqual(trimCharacters('one two', 4, true, '...'), 'one...');
  });

  it('Does not cut inside an HTML entity', () => {
    assert.strictEqual(trimCharacters('a&amp;b c d', 4, true, '...'), 'a...');
  });

  it('Does not cut an emoji in half', () => {
    assert.strictEqual(trimCharacters('ab\u{1F600}cd', 3, true, '...'), 'ab...');
  });

  it('Treats non-breaking spaces as spaces', () => {
    assert.strictEqual(trimCharacters('one\u00a0two three', 8, false, '.'), 'one two.');
  });

  it('Uses 155 characters when charLength is missing, zero or negative', () => {
    const long = 'a'.repeat(200);
    const expected = 'a'.repeat(155) + '&hellip;';

    assert.strictEqual(trimCharacters(long), expected);
    assert.strictEqual(trimCharacters(long, 0), expected);
    assert.strictEqual(trimCharacters(long, -2), expected);
  });

  it('Accepts charLength given as text', () => {
    assert.strictEqual(trimCharacters('hello world', '5', true, '...'), 'hello...');
  });

  it('Returns short text unchanged', () => {
    assert.strictEqual(trimCharacters('one two', 7, false, '...'), 'one two');
  });

  it('Returns an empty string for missing text and converts numbers', () => {
    assert.strictEqual(trimCharacters(undefined, 5), '');
    assert.strictEqual(trimCharacters(null, 5), '');
    assert.strictEqual(trimCharacters(123456, 3, true, '...'), '123...');
  });
});
