import globals from "globals";
import eslint from "@eslint/js";
import tseslint from "typescript-eslint";
import importPlugin from "eslint-plugin-import";
import pluginReact from "eslint-plugin-react";
import regexpPlugin from "eslint-plugin-regexp";
import stylistic from "@stylistic/eslint-plugin";
import compat from "eslint-plugin-compat";

export default [
  {
    ignores: [
      "dist/",
      "dev-dist/",
      "coverage/",
      "eslint.config.js",
      "gen-static.ts",
      "vite-env.d.ts",
      "vite.config.ts",
      "vitest.config.ts",
    ]
  },
  { files: ["**/*.{js,mjs,cjs,ts,jsx,tsx}"] },
  {
    languageOptions: {
      globals: globals.browser,
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    }
  },
  compat.configs["flat/recommended"],
  eslint.configs.recommended,
  ...tseslint.configs.strictTypeChecked,
  ...tseslint.configs.stylisticTypeChecked,
  importPlugin.flatConfigs.recommended,
  importPlugin.flatConfigs.typescript,
  pluginReact.configs.flat.recommended,
  regexpPlugin.configs.recommended,
  {
    plugins: { "@stylistic": stylistic },
    rules: {
      "eqeqeq": ["error", "smart"],
      "import/no-named-as-default-member": "off",
      "import/no-unresolved": ["error", {
        ignore: ['.+\?worker$', 'virtual:pwa-register', 'react-error-boundary'],
      }],
      "import/no-cycle": "error",
      "react/react-in-jsx-scope": "off",
      "@stylistic/indent": ["error", 2],
      "@stylistic/semi": "error",
      "@stylistic/comma-dangle": ["error", {
        arrays: "always-multiline",
        objects: "always-multiline",
        imports: "always-multiline",
        exports: "always-multiline",
      }],
      "@stylistic/brace-style": ["error", "stroustrup", {
        allowSingleLine: true,
      }],
      "@stylistic/arrow-parens": ["error", "always"],
      "@stylistic/space-infix-ops": "error",
      "@stylistic/operator-linebreak": ["error", "before"],
      "@stylistic/member-delimiter-style": ["error", {
        multiline: { delimiter: "comma" },
        singleline: { delimiter: "comma" },
      }],
      "@stylistic/no-mixed-operators": "error",
      "@stylistic/quote-props": ["error", "consistent-as-needed"],
      "@typescript-eslint/restrict-template-expressions": ["error", { allowNumber: true }],
      "@typescript-eslint/no-unnecessary-condition": ["error", { allowConstantLoopConditions: 'only-allowed-literals' }],
      "regexp/no-obscure-range": ["error", { "allowed": "all" }],
      "no-misleading-character-class": ["error", { "allowEscape": true }],
      "no-control-regex": "off",
    },
  },
  {
    settings: {
      react: { version: "detect" },
      polyfills: ["DecompressionStream"],
    },
  },
];
