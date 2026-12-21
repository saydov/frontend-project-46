const INDENT_SIZE = 4;

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const keyIndent = (depth) => ' '.repeat(depth * INDENT_SIZE);
const markerIndent = (depth) => ' '.repeat(depth * INDENT_SIZE - 2);

const stringify = (value, depth) => {
  if (!isObject(value)) {
    return String(value);
  }
  const lines = Object.entries(value)
    .map(([key, nested]) => `${keyIndent(depth + 1)}${key}: ${stringify(nested, depth + 1)}`);
  return `{\n${lines.join('\n')}\n${keyIndent(depth)}}`;
};

const line = (depth, marker, key, value) => (
  `${markerIndent(depth)}${marker} ${key}: ${stringify(value, depth)}`
);

const iter = (nodes, depth) => {
  const lines = nodes.flatMap((node) => {
    switch (node.type) {
      case 'nested':
        return `${keyIndent(depth)}${node.key}: ${iter(node.children, depth + 1)}`;
      case 'added':
        return line(depth, '+', node.key, node.value);
      case 'removed':
        return line(depth, '-', node.key, node.value);
      case 'unchanged':
        return line(depth, ' ', node.key, node.value);
      case 'changed':
        return [line(depth, '-', node.key, node.value1), line(depth, '+', node.key, node.value2)];
      default:
        throw new Error(`Unknown node type: '${node.type}'`);
    }
  });
  return `{\n${lines.join('\n')}\n${keyIndent(depth - 1)}}`;
};

const stylish = (tree) => iter(tree, 1);

export default stylish;
