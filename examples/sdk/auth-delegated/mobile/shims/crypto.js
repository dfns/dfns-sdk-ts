// @dfns/sdk imports Node's `crypto` module for `getRandomValues`, which React Native does not
// have. Metro resolves `crypto` to this file (see metro.config.js), and
// react-native-get-random-values (imported first in index.js) provides the global it forwards to.
module.exports = {
  getRandomValues: (array) => globalThis.crypto.getRandomValues(array),
}
