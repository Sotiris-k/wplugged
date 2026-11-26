const markdownIt = require('markdown-it');

module.exports = async (children) => {
  const md = new markdownIt();
  return md.render(children);
};
