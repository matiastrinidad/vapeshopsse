'use server'

import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'

export interface CustomerData {
  fullName: string
  dni: string
  email: string
  phone: string
  message?: string
}

export async function submitCustomerData(formData: FormData) {
  const customerData: CustomerData = {
    fullName: formData.get('fullName') as string,
    dni: formData.get('dni') as string,
    email: formData.get('email') as string,
    phone: formData.get('phone') as string,
    message: formData.get('message') as string || '',
  }

  console.log('Processing customer data:', customerData)

  // Basic validation
  if (!customerData.fullName || !customerData.dni || !customerData.email || !customerData.phone) {
    throw new Error('Todos los campos obligatorios deben ser completados')
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(customerData.email)) {
    throw new Error('El email no tiene un formato válido')
  }

  // DNI validation (8 digits)
  const dniRegex = /^\d{8}$/
  if (!dniRegex.test(customerData.dni)) {
    throw new Error('El DNI debe tener 8 dígitos')
  }

  // Store customer data in cookies
  const cookieStore = await cookies()

  // Set cookies with 1 hour expiration (enough for checkout process)
  const cookieOptions = {
    maxAge: 60 * 60, // 1 hour
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
  }

  cookieStore.set('checkout_customer_data', JSON.stringify(customerData), cookieOptions)

  console.log('Customer data saved to cookies, redirecting to review')

  redirect('/checkout/review')
}

export async function getCustomerData(): Promise<CustomerData | null> {
  const cookieStore = await cookies()
  const customerDataCookie = cookieStore.get('checkout_customer_data')

  if (!customerDataCookie?.value) {
    return null
  }

  try {
    return JSON.parse(customerDataCookie.value) as CustomerData
  } catch {
    return null
  }
}

export async function clearCustomerData() {
  const cookieStore = await cookies()
  cookieStore.delete('checkout_customer_data')
}