import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import vitest from "@vitest/eslint-plugin";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";

// Métodos do "vi" que substituem código, dependências, ambiente ou relógio.
const metodosDeMock = [
  "doMock",
  "fn",
  "importMock",
  "mock",
  "mocked",
  "mockObject",
  "setSystemTime",
  "spyOn",
  "stubEnv",
  "stubGlobal",
  "useFakeTimers",
  "when",
];
const semMocks =
  "Mocks são proibidos: os testes usam o servidor e o banco de verdade (AGENTS.md).";

const eslintConfig = defineConfig([
  // Regras recomendadas do JavaScript. Os globais de Node e do navegador vêm
  // da configuração do Next.js.
  {
    files: ["**/*.{js,jsx,mjs}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  // Regras do Vitest, apenas nos arquivos de teste.
  {
    files: ["tests/**/*.test.js"],
    ...vitest.configs.recommended,
  },
  // Bloqueia mocks em tudo que está em tests/, inclusive arquivos auxiliares.
  {
    files: ["tests/**/*.{js,jsx,mjs}"],
    plugins: { vitest },
    rules: {
      "vitest/no-mocks-import": "error",
      "vitest/no-restricted-vi-methods": [
        "error",
        Object.fromEntries(metodosDeMock.map((metodo) => [metodo, semMocks])),
      ],
    },
  },
  // Desativa regras do ESLint que conflitam com o Prettier.
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
