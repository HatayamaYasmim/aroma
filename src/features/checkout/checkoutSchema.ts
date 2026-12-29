import { z } from 'zod'

export const checkoutSchema = z.object({
  name: z.string()
    .trim()
    .min(3, 'Informe um nome com pelo menos 3 caracteres.'),

  email: z.string()
    .trim()
    .email('Informe um e-mail válido.'),

  quantity: z.number()
    .int()
    .min(1, 'Selecione pelo menos uma unidade.')
    .max(10, 'O limite é de 10 unidades por pedido.'),
})

export type CheckoutData = z.infer<typeof checkoutSchema>