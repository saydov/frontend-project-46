import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, test } from '@jest/globals';
import genDiff from '@hexlet/code';

const dirname = path.dirname(fileURLToPath(import.meta.url));
const getFixturePath = (filename) => path.join(dirname, '..', '__fixtures__', filename);
const readFixture = (filename) => fs.readFileSync(getFixturePath(filename), 'utf-8').trim();

const extensions = ['json', 'yml'];

describe.each(extensions)('flat %s', (ext) => {
  test('absolute paths', () => {
    const actual = genDiff(getFixturePath(`flat1.${ext}`), getFixturePath(`flat2.${ext}`));
    expect(actual).toBe(readFixture('expected_flat.txt'));
  });

  test('relative paths', () => {
    const actual = genDiff(`__fixtures__/flat1.${ext}`, `__fixtures__/flat2.${ext}`);
    expect(actual).toBe(readFixture('expected_flat.txt'));
  });
});

describe.each(extensions)('nested %s', (ext) => {
  const filepath1 = getFixturePath(`file1.${ext}`);
  const filepath2 = getFixturePath(`file2.${ext}`);

  test('stylish by default', () => {
    expect(genDiff(filepath1, filepath2)).toBe(readFixture('expected_stylish.txt'));
  });

  test.each(['stylish', 'plain', 'json'])('%s', (formatName) => {
    const expected = readFixture(`expected_${formatName}.txt`);
    expect(genDiff(filepath1, filepath2, formatName)).toBe(expected);
  });
});

test('unknown file format', () => {
  expect(() => genDiff(getFixturePath('expected_flat.txt'), getFixturePath('flat2.json')))
    .toThrow("Unknown file format: 'txt'");
});

test('unknown output format', () => {
  expect(() => genDiff(getFixturePath('file1.json'), getFixturePath('file2.json'), 'xml'))
    .toThrow("Unknown output format: 'xml'");
});
