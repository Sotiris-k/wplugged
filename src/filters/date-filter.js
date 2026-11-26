module.exports = (value, locale) => new Intl.DateTimeFormat(locale, {
  year: 'numeric',
  month: 'long',
  day: '2-digit',
}).format(new Date(value));
