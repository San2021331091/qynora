const { getDefaultConfig } = require('expo/metro-config');
const { withUniwindConfig } = require('uniwind/metro');

const config = withUniwindConfig(getDefaultConfig(__dirname), {
  cssEntryFile: './global.css',
  dtsFile: './uniwind-types.d.ts',
});
// Prefer CJS builds: some ESM builds (zustand) use import.meta, which breaks
// Metro's classic-script web bundle.
config.resolver.resolverMainFields = ['react-native', 'browser', 'main'];
module.exports = config;
// Force zustand CJS entry (its ESM build uses import.meta.env).
const path = require('path');
const origResolve = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName === 'zustand') return { type: 'sourceFile', filePath: path.join(__dirname, 'node_modules/zustand/index.js') };
  if (moduleName === 'zustand/middleware') return { type: 'sourceFile', filePath: path.join(__dirname, 'node_modules/zustand/middleware.js') };
  if (moduleName === 'zustand/vanilla') return { type: 'sourceFile', filePath: path.join(__dirname, 'node_modules/zustand/vanilla.js') };
  return origResolve ? origResolve(context, moduleName, platform) : context.resolveRequest(context, moduleName, platform);
};
