import { load } from 'js-yaml';

const parsers = {
  json: JSON.parse,
  yml: load,
  yaml: load,
};

const parse = (content, format) => {
  if (!Object.hasOwn(parsers, format)) {
    throw new Error(`Unknown file format: '${format}'`);
  }
  return parsers[format](content);
};

export default parse;
