import { describe, it, expect } from "vitest";
import { checkoutSchema } from "../checkoutSchema";

describe("Validação do checkout", () => {
  const validData = {
    name: "Maria da Silva",
    email: "maria@example.com",
    quantity: 1,
  };

  it("deve aceitar dados válidos", () => {
    const result = checkoutSchema.safeParse(validData);

    expect(result.success).toBe(true);
  });

  it("deve rejeitar um nome inválido", () => {
    const result = checkoutSchema.safeParse({
      ...validData,
      name: "A",
    });

    expect(result.success).toBe(false);
  });

  it("deve rejeitar um e-mail inválido", () => {
    const result = checkoutSchema.safeParse({
      ...validData,
      email: "email-invalido",
    });

    expect(result.success).toBe(false);
  });

  it.each([0, -1, 11, 1.5])("deve rejeitar a quantidade %s", (quantity) => {
    const result = checkoutSchema.safeParse({
      ...validData,
      quantity,
    });

    expect(result.success).toBe(false);
  });
});
