import type {
  PaymentGateway,
  PaymentRequest,
  PaymentResponse,
  PaymentResult,
} from './payment.types'

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

class MockPaymentGateway implements PaymentGateway {
  async createPayment(
    request: PaymentRequest
  ): Promise<PaymentResponse> {
    await delay(1200)

    if (!Number.isFinite(request.amount) || request.amount <= 0) {
      throw new Error('Valor de pagamento inválido.')
    }

    return {
      id: `mock_${crypto.randomUUID()}`,
      amount: request.amount,
      currency: request.currency,
      method: request.method,
      reference: request.reference,
      status: 'pending',
      environment: 'mock',
      simulated: true,
      created_at: new Date().toISOString(),
    }
  }

  async simulateResult(
    payment: PaymentResponse,
    status: PaymentResult
  ): Promise<PaymentResponse> {
    if (payment.status !== 'pending') {
      throw new Error('A simulação já foi finalizada.')
    }

    await delay(1000)

    return {
      ...payment,
      status,
    }
  }
}

export const mockPaymentGateway = new MockPaymentGateway()