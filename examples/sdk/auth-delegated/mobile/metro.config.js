const path = require('path')
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config')

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const config = {
  resolver: {
    extraNodeModules: {
      crypto: path.resolve(__dirname, 'shims/crypto.js'),
    },
  },
}

module.exports = mergeConfig(getDefaultConfig(__dirname), config)
