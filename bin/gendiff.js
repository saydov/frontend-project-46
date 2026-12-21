#!/usr/bin/env node
import { program } from 'commander';
import pkg from '../package.json' with { type: 'json' };
import genDiff from '../src/index.js';

program
  .name('gendiff')
  .description('Compares two configuration files and shows a difference.')
  .version(pkg.version)
  .argument('<filepath1>')
  .argument('<filepath2>')
  .option('-f, --format [type]', 'output format', 'stylish')
  .action((filepath1, filepath2, { format }) => {
    try {
      console.log(genDiff(filepath1, filepath2, format));
    } catch (error) {
      program.error(error.message);
    }
  })
  .parse();
