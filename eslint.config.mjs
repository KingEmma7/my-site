import { defineConfig } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypeScript from 'eslint-config-next/typescript';
import local from './.eslintrc.json' with { type: 'json' };

export default defineConfig([
  ...nextVitals,
  ...nextTypeScript,
  { files: ['src/**/*.{ts,tsx}'], rules: local.rules },
]);
