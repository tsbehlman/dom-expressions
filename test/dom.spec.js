const path = require('path')
const pluginTester = require('babel-plugin-tester').default;
const plugin = require('../index');

pluginTester({
  plugin,
  pluginOptions: {
    moduleName: 'r-dom',
    builtIns: ['For'],
    contextToCustomElements: true,
    customAttributes: {
      customClassList: "applyCustomClassList",
      customEvents: {
        module: "r-dom-events",
        setter: "applyCustomEvents"
      },
      customStyle: {
        module: false,
        setter: "applyCustomStyle"
      }
    }
  },
  title: 'Convert JSX',
  fixtures: path.join(__dirname, '__dom_fixtures__'),
  snapshot: true
});
