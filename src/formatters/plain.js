const stringify = (value) => {
  if (value !== null && typeof value === 'object') {
    return '[complex value]';
  }
  if (typeof value === 'string') {
    return `'${value}'`;
  }
  return String(value);
};

const iter = (nodes, ancestry) => nodes.flatMap((node) => {
  const path = [...ancestry, node.key];
  const property = path.join('.');

  switch (node.type) {
    case 'nested':
      return iter(node.children, path);
    case 'added':
      return `Property '${property}' was added with value: ${stringify(node.value)}`;
    case 'removed':
      return `Property '${property}' was removed`;
    case 'changed': {
      const from = stringify(node.value1);
      const to = stringify(node.value2);
      return `Property '${property}' was updated. From ${from} to ${to}`;
    }
    case 'unchanged':
      return [];
    default:
      throw new Error(`Unknown node type: '${node.type}'`);
  }
});

const plain = (tree) => iter(tree, []).join('\n');

export default plain;
