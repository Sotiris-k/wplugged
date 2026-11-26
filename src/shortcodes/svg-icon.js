const { readFile } = require('node:fs/promises');
const path = require('node:path');
const { parse, stringify } = require('himalaya');

module.exports = async (src, cls) => {
  const source = await readFile(path.resolve(src), 'utf8');
  const svg = parse(source);

  svg[0].attributes.push({
    key: 'class',
    value: cls || 'icon',
  });

  return stringify(svg);
};
