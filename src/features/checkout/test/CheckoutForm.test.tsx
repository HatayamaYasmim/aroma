import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { CheckoutForm } from "../CheckoutForm";
import { products } from "../../catalog/products";

describe("Formulário de checkout", () => {
  const product = products[0];

  function renderCheckout() {
    const onProcessingChange = vi.fn();

    render(
      <CheckoutForm
        product={product}
        onProcessingChange={onProcessingChange}
      />,
    );

    return {
      user: userEvent.setup(),
      onProcessingChange,
    };
  }

  it("deve exibir erros ao enviar o formulário vazio", async () => {
    const { user } = renderCheckout();

    await user.click(
      screen.getByRole("button", {
        name: "Iniciar pagamento de teste",
      }),
    );

    expect(
      await screen.findByText("Informe um nome com pelo menos 3 caracteres."),
    ).toBeInTheDocument();

    expect(screen.getByText("Informe um e-mail válido.")).toBeInTheDocument();
  });

  it("deve atualizar o total ao alterar a quantidade", async () => {
    const { user } = renderCheckout();

    const quantity = screen.getByRole("spinbutton", {
      name: "Quantidade",
    });

    await user.clear(quantity);
    await user.type(quantity, "2");

    expect(screen.getByText(/R\$\s*69,80/)).toBeInTheDocument();
  });

  it("deve iniciar e concluir um pagamento simulado", async () => {
    const { user, onProcessingChange } = renderCheckout();

    await user.type(screen.getByLabelText("Nome completo"), "Maria da Silva");

    await user.type(screen.getByLabelText("E-mail"), "maria@example.com");

    await user.click(
      screen.getByRole("button", {
        name: "Iniciar pagamento de teste",
      }),
    );

    expect(
      await screen.findByText(
        "Pagamento de teste iniciado",
        {},
        { timeout: 3000 },
      ),
    ).toBeInTheDocument();

    expect(onProcessingChange).toHaveBeenCalledWith(true);

    await user.click(
      screen.getByRole("button", {
        name: "Simular sucesso",
      }),
    );

    expect(
      await screen.findByText("Sucesso simulado", {}, { timeout: 3000 }),
    ).toBeInTheDocument();

    expect(onProcessingChange).toHaveBeenLastCalledWith(false);
  }, 8000);
});
