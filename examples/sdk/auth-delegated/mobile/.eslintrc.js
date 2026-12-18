module.exports = {
  root: true,
  extends: '@react-native',
  overrides: [
    {
      files: ['jest.setup.js'],
      env: { jest: true },
    },
    {
      files: ['shims/*.js'],
      env: { es2020: true },
    },
  ],
}
