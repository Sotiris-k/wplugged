const { minify } = require('html-minifier-terser');

module.exports = async (value, outputPath) => {
  if (outputPath && outputPath.includes('.html')) {
    return minify(value, {
      useShortDoctype: true,
      removeComments: true,
      collapseWhitespace: true,
      minifyCSS: true,
    });
  }

  return value;
};
