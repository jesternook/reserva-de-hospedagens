module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ['babel-preset-expo', { native: { unstable_transformProfile: 'hermes-v0' } }],
    ],
    env: {
      test: {
        plugins: ['@babel/plugin-transform-arrow-functions'],
      },
    },
  };
};
