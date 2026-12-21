import fs from 'node:fs';
import path from 'node:path';
import parse from './parsers.js';
import buildTree from './buildTree.js';
import format from './formatters/index.js';

const readFile = (filepath) => {
  const content = fs.readFileSync(path.resolve(filepath), 'utf-8');
  const extension = path.extname(filepath).slice(1).toLowerCase();
  return parse(content, extension);
};

const genDiff = (filepath1, filepath2, formatName = 'stylish') => {
  const tree = buildTree(readFile(filepath1), readFile(filepath2));
  return format(tree, formatName);
};

export default genDiff;
