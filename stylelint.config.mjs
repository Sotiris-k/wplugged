export default {
  extends: ['stylelint-config-sass-guidelines'],
  plugins: ['stylelint-order'],
  rules: {
    'selector-max-compound-selectors': 5,
    'max-nesting-depth': 4,
    'selector-no-vendor-prefix': [
      true,
      {
        ignoreSelectors: ['/-moz-.*/', '/-ms-.*/', '/-webkit-.*/'],
      },
    ],
    // Nested Sass `&__element` selectors are misread as type selectors by
    // Stylelint 17, so this rule produces false positives across the BEM styles.
    'selector-no-qualifying-type': null,
    'value-no-vendor-prefix': [
      true,
      {
        ignoreValues: ['box'],
      },
    ],
    'selector-class-pattern': null,
    'scss/percent-placeholder-pattern': null,
    'order/properties-alphabetical-order': true,
  },
};
