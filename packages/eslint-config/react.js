import { createRequire } from 'node:module';
import path from 'node:path';

import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';

import base from './base.js';

// eslint-plugin-react's 'detect' calls context.getFilename, which ESLint 10 removed, so every
// .tsx/.jsx file crashes the run. Resolve React from the project being linted (ESLint's cwd) and
// pass its version explicitly. 'detect' stays as the fallback, which still works on ESLint 9.
const resolveProjectReactVersion = () => {
  const requireFromProject = createRequire(path.join(process.cwd(), 'package.json'));
  try {
    return requireFromProject('react/package.json').version;
  } catch {
    return 'detect';
  }
};

/** @type {import('eslint').Linter.Config[]} */
export default [
  ...base,
  {
    files: ['**/*.{tsx,jsx}'],
    plugins: {
      react,
      'react-hooks': reactHooks,
    },
    settings: {
      react: {
        version: resolveProjectReactVersion(),
      },
    },
    rules: {
      ...react.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      'react/react-in-jsx-scope': 'off',
      'react/prop-types': 'off',
    },
  },
];
