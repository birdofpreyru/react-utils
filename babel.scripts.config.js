// Babel config for compilation of helper scripts (bin-ts-src > bin).

import coreJsPackage from 'core-js/package.json' with { type: 'json' };

export default {
  plugins: [
    '@babel/transform-runtime',
    ['polyfill-corejs3', {
      method: 'usage-pure',
      version: coreJsPackage.version,
    }],
  ],
  presets: [
    ['@babel/env', { modules: false }],
    '@babel/typescript',
  ],
  targets: 'maintained node versions',
};
