import { readFile } from 'node:fs/promises';
import { parse } from 'acorn';

// Parse data, never evaluate repository JavaScript (including getters and calls).
function literal(node) {
  if (node.type === 'Literal' && typeof node.value === 'string') return node.value;
  if (node.type === 'ArrayExpression') return node.elements.map(literal);
  if (node.type === 'ObjectExpression') {
    const entries = node.properties.map((property) => {
      if (property.type !== 'Property' || property.kind !== 'init'
          || property.method || property.computed || property.shorthand) throw new Error('Non-data property');
      const key = property.key.type === 'Identifier' ? property.key.name : property.key.value;
      if (typeof key !== 'string' || ['__proto__', 'constructor', 'prototype'].includes(key)) {
        throw new Error('Unsafe key');
      }
      return [key, literal(property.value)];
    });
    if (new Set(entries.map(([key]) => key)).size !== entries.length) throw new Error('Duplicate key');
    return Object.fromEntries(entries);
  }
  throw new Error('Only string, array, and object literals are allowed');
}

try {
  const source = await readFile(process.argv[2], 'utf8');
  if (Buffer.byteLength(source) > 512000) throw new Error('Content too large');
  const ast = parse(source, { ecmaVersion: 'latest' });
  const statement = ast.body[0];
  const assignment = statement?.expression;
  const target = assignment?.left;
  const freeze = assignment?.right;
  if (ast.body.length !== 1 || statement.type !== 'ExpressionStatement'
      || assignment.type !== 'AssignmentExpression' || assignment.operator !== '='
      || target.type !== 'MemberExpression' || target.computed
      || target.object.name !== 'window' || target.property.name !== 'CV_CONTENT'
      || freeze.type !== 'CallExpression' || freeze.arguments.length !== 1
      || freeze.callee.type !== 'MemberExpression' || freeze.callee.computed
      || freeze.callee.object.name !== 'Object' || freeze.callee.property.name !== 'freeze'
      || freeze.arguments[0].type !== 'ObjectExpression') throw new Error('Invalid CV export');
  process.stdout.write(JSON.stringify(literal(freeze.arguments[0])));
} catch {
  process.stderr.write('CV source must contain only window.CV_CONTENT = Object.freeze(data).\n');
  process.exitCode = 1;
}
