/**
 * Shared ESLint preset for the whole monorepo.
 *
 * Contains rules for TypeScript, Node.js and Next.js / React.
 * Usage in an app / package (legacy config):
 *
 *   // .eslintrc.cjs
 *   module.exports = {
 *     root: true,
 *     extends: ["@repo/eslint-config"],
 *   };
 *
 * @type {import("eslint").Linter.Config}
 */
module.exports = {
  parser: "@typescript-eslint/parser",
  parserOptions: {
    ecmaVersion: 2022,
    sourceType: "module",
    ecmaFeatures: { jsx: true },
  },
  env: {
    browser: true,
    node: true,
    es2022: true,
  },
  plugins: ["@typescript-eslint"],
  extends: [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "next/core-web-vitals",
    "prettier",
  ],
  settings: {
    next: {
      // Next.js apps override rootDir locally; in packages the Next rules simply don't match.
      rootDir: ["apps/*/"],
    },
  },
  rules: {
    // Project requirement: no `any`.
    "@typescript-eslint/no-explicit-any": "error",
    "@typescript-eslint/no-unused-vars": [
      "warn",
      {
        argsIgnorePattern: "^_",
        varsIgnorePattern: "^_",
        caughtErrorsIgnorePattern: "^_",
      },
    ],
    "@typescript-eslint/consistent-type-imports": [
      "warn",
      { prefer: "type-imports", fixStyle: "inline-type-imports" },
    ],
    "no-unused-vars": "off",
    "no-console": ["warn", { allow: ["warn", "error", "info"] }],
  },
  ignorePatterns: [
    "node_modules/",
    "dist/",
    ".next/",
    ".turbo/",
    "build/",
    "*.config.js",
    "*.config.cjs",
    "*.config.mjs",
  ],
};
