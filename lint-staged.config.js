/** @type {import('lint-staged').Configuration} */
export default {
  '*.{ts,tsx,js,mjs}': ['eslint --fix --no-warn-ignored', 'prettier --write'],
  '*.{json,md,css,yaml,yml,html}': 'prettier --write',
}
