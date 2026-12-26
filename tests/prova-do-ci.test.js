import { expect, test, vi } from "vitest";

// Erros propositais, para provar que o CI trava. Serão removidos antes do merge.
test("usa um mock", () => {
  const variavelNaoUsada = 1;
  const mock = vi.fn();
  mock();

  expect(mock).toHaveBeenCalled();
});

test("tem um expect que nunca é executado", () => {
  [].forEach((item) => expect(item).toBe(true));
});
