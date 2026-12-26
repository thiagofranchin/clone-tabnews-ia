import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    globalSetup: ["tests/global-setup.mjs"],
    testTimeout: 15000,
    // Falha o teste que termina sem executar nenhum expect.
    expect: { requireAssertions: true },
  },
});
