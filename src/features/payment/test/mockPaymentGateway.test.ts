import { describe, it, expect } from "vitest";
import { mockPaymentGateway } from "../mockPaymentGateway";
import type { PaymentRequest, PaymentResult } from "../payment.types";

describe("Gateway de pagamento simulada", () => {
  const request: PaymentRequest = {
    amount: 34.9,
    currency: "BRL",
    method: "pix",
    reference: "pedido-teste",
    name: "Maria da Silva",
    email: "maria@example.com",
  };

  it("deve criar um pagamento simulado pendente", async () => {
    const response = await mockPaymentGateway.createPayment(request);

    expect(response.status).toBe("pending");
    expect(response.simulated).toBe(true);
    expect(response.environment).toBe("mock");
    expect(response.amount).toBe(34.9);
    expect(response.id).toMatch(/^mock_/);
  });

  it("deve rejeitar um pagamento com valor inválido", async () => {
    await expect(
      mockPaymentGateway.createPayment({
        ...request,
        amount: 0,
      }),
    ).rejects.toThrow("Valor de pagamento inválido.");
  });

  const scenarios: PaymentResult[] = [
    "approved",
    "declined",
    "failed",
    "cancelled",
  ];

  it.each(scenarios)("deve simular o resultado %s", async (status) => {
    const payment = await mockPaymentGateway.createPayment(request);

    const result = await mockPaymentGateway.simulateResult(payment, status);

    expect(result.status).toBe(status);
    expect(result.simulated).toBe(true);
    expect(result.id).toBe(payment.id);
  });

  it("não deve permitir finalizar novamente uma simulação concluída", async () => {
    const payment = await mockPaymentGateway.createPayment(request);

    const completed = await mockPaymentGateway.simulateResult(
      payment,
      "approved",
    );

    await expect(
      mockPaymentGateway.simulateResult(completed, "cancelled"),
    ).rejects.toThrow("A simulação já foi finalizada.");
  });
});
