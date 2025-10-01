'use server'

import { MercadoPagoConfig, Preference } from 'mercadopago'
import { getCustomerData, clearCustomerData } from './checkout'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

// Initialize MercadoPago client
const client = new MercadoPagoConfig({
  accessToken: process.env.MERCADOPAGO_ACCESS_TOKEN!,
  options: {
    timeout: 5000,
    idempotencyKey: 'abc',
  },
})

interface CartItem {
  id: string
  title: string
  unit_price: number
  quantity: number
  picture_url?: string
}

export async function createPaymentPreference() {
  // Get customer data from cookies
  const customerData = await getCustomerData()
  if (!customerData) {
    redirect('/checkout')
  }

  // Get cart data from cookies
  const cookieStore = await cookies()
  const cartCookie = cookieStore.get('cart')

  if (!cartCookie?.value) {
    redirect('/carrito')
  }

  let cartItems: CartItem[]
  try {
    const cartData = JSON.parse(cartCookie.value)
    cartItems = cartData.items || []
  } catch {
    redirect('/carrito')
  }

  if (cartItems.length === 0) {
    redirect('/carrito')
  }

  // Prepare items for MercadoPago
  const items = cartItems.map(item => ({
    id: item.id,
    title: item.title,
    unit_price: item.unit_price,
    quantity: item.quantity,
    picture_url: item.picture_url,
    currency_id: 'ARS',
  }))

  // Calculate total
  const total = items.reduce((sum, item) => sum + (item.unit_price * item.quantity), 0)

  const preference = new Preference(client)

  try {
    const result = await preference.create({
      body: {
        items,
        payer: {
          name: customerData.fullName.split(' ')[0],
          surname: customerData.fullName.split(' ').slice(1).join(' '),
          email: customerData.email,
          phone: {
            area_code: '',
            number: customerData.phone,
          },
          identification: {
            type: 'DNI',
            number: customerData.dni,
          },
        },
        back_urls: {
          success: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/checkout/success`,
          failure: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/checkout/failure`,
          pending: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/checkout/pending`,
        },
        auto_return: 'approved',
        notification_url: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/webhooks/mercadopago`,
        statement_descriptor: 'VAPESHOP CBA',
        external_reference: `ORDER_${Date.now()}`,
        metadata: {
          customer_dni: customerData.dni,
          customer_message: customerData.message || '',
          customer_full_name: customerData.fullName,
          customer_phone: customerData.phone,
          order_date: new Date().toISOString(),
          cart_items: JSON.stringify(cartItems),
        },
        payment_methods: {
          excluded_payment_types: [],
          excluded_payment_methods: [],
          installments: 12,
        },
        shipments: {
          mode: 'not_specified',
        },
        additional_info: {
          items: items.map(item => ({
            id: item.id,
            title: item.title,
            description: item.title,
            picture_url: item.picture_url,
            category_id: 'electronics',
            quantity: item.quantity,
            unit_price: item.unit_price,
          })),
          payer: {
            first_name: customerData.fullName.split(' ')[0],
            last_name: customerData.fullName.split(' ').slice(1).join(' '),
            phone: {
              area_code: '',
              number: customerData.phone,
            },
            address: {
              zip_code: '',
              street_name: '',
              street_number: '',
            },
          },
        },
      },
    })

    return {
      success: true,
      id: result.id,
      init_point: result.init_point,
      sandbox_init_point: result.sandbox_init_point,
    }
  } catch (error) {
    console.error('Error creating MercadoPago preference:', error)
    return {
      success: false,
      error: 'Error al crear la preferencia de pago',
    }
  }
}

export async function processPayment(formData: FormData) {
  const result = await createPaymentPreference()

  if (!result.success) {
    throw new Error(result.error || 'Error al procesar el pago')
  }

  // Use sandbox for development, production URL for production
  const paymentUrl = process.env.NODE_ENV === 'production'
    ? result.init_point
    : result.sandbox_init_point

  if (!paymentUrl) {
    throw new Error('Error al obtener la URL de pago')
  }

  // Clear customer data after successful payment initiation
  await clearCustomerData()

  // Redirect to MercadoPago
  redirect(paymentUrl)
}