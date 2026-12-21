import { isDeepStrictEqual } from 'node:util';

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

const buildTree = (data1, data2) => {
  const keys = [...new Set([...Object.keys(data1), ...Object.keys(data2)])].toSorted();

  return keys.map((key) => {
    const value1 = data1[key];
    const value2 = data2[key];

    if (!Object.hasOwn(data2, key)) {
      return { key, type: 'removed', value: value1 };
    }
    if (!Object.hasOwn(data1, key)) {
      return { key, type: 'added', value: value2 };
    }
    if (isObject(value1) && isObject(value2)) {
      return { key, type: 'nested', children: buildTree(value1, value2) };
    }
    if (isDeepStrictEqual(value1, value2)) {
      return { key, type: 'unchanged', value: value1 };
    }
    return {
      key, type: 'changed', value1, value2,
    };
  });
};

export default buildTree;
