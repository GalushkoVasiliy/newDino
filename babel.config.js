module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        alias: {
          components: './src/components',
          modules: './src/modules',
          reducers: './src/screens',
          utils: './src/utils',
          services: './src/services',
          Routing: './src/Routing',
          animations: './src/animations',
          resources: './src/resources',
          '@assets': './src/resources/assets',
        },
      },
    ],
    'react-native-reanimated/plugin',
    // 'react-native-worklets/plugin',
  ],
};
