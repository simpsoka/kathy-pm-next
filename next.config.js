const fs = require('fs');
const withMDX = require('@next/mdx')({
  extension: /\.mdx?$/,
});

module.exports = withMDX({
  env: {
   noflash: fs.readFileSync('./public/scripts/noflash.js').toString()
 },
  i18n: {
    locales: ['en-US'],
    defaultLocale: 'en-US',
  },
  pageExtensions: ['js', 'jsx', 'mdx'],
  // Pin the project root so Next doesn't pick up a stray lockfile in the home folder.
  turbopack: { root: __dirname },
});
