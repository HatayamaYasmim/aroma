export type PaymentStatus =
  | 'pending'
  | 'approved'
  | 'declined'
  | 'failed'
  | 'cancelled'

export type PaymentResult = Exclude<PaymentStatus, 'pending'>

export interface PaymentRequest {
  amount: number
  currency: 'BRL'
  method: 'pix'
  reference: string
  name: string
  email: string
}

export interface PaymentResponse {
  id: string
  amount: number
  currency: 'BRL'
  method: 'pix'
  reference: string
  status: PaymentStatus
  environment: 'mock'
  simulated: true
  created_at: string
}

export interface PaymentGateway {
  createPayment(
    request: PaymentRequest
  ): Promise<PaymentResponse>
}