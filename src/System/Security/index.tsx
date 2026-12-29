export * from './Anti-Bot';
export * from './Engine';
export * from './APM';

import AntiBot from './Anti-Bot';
import SecurityEngine from './Engine';
import APM from './APM';

export { default as AntiBot } from './Anti-Bot';
export { default as SecurityEngine } from './Engine';
export { default as APM } from './APM';

export const SecurityHub = {
  AntiBot,
  SecurityEngine,
  APM,
};

export default SecurityHub;
