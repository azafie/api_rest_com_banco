import js from "@eslint/js";
import globals from "globals";
import prettier from "eslint-plugin-prettier";

export default [
  js.configs.recommended,
  {
    files: ["**/*.js"],
    plugins: {
      prettier,
    },
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    rules: {
      // 🎨 PRETTIER - PARA CORRIGIR AUTOMATICAMENTE
      "prettier/prettier": "error",

      // 🚨 REGRAS ESLINT
      "no-unused-vars": ["error", { argsIgnorePattern: "next" }],
      "no-console": "off",

      // ✅ SUAS REGRAS
      "class-methods-use-this": "off",
      "no-param-reassign": "off",
      camelcase: "off",
    },
  },
];
