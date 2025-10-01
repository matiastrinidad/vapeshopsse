import { getCustomerData } from '@/lib/actions/checkout'
import { processPayment } from '@/lib/actions/mercadopago'
import { ArrowLeft, ShoppingBag, User, CreditCard } from 'lucide-react'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'

interface CartItem {
  id: string
  title: string
  unit_price: number
  quantity: number
  picture_url?: string
}

async function getCartData() {
  const cookieStore = await cookies()
  const cartCookie = cookieStore.get('cart')

  if (!cartCookie?.value) {
    return { items: [], total: 0 }
  }

  try {
    const cartData = JSON.parse(cartCookie.value)
    const items: CartItem[] = cartData.items || []
    const total = items.reduce((sum, item) => sum + (item.unit_price * item.quantity), 0)
    return { items, total }
  } catch {
    return { items: [], total: 0 }
  }
}

export default async function CheckoutReviewPage() {
  // Get customer data
  const customerData = await getCustomerData()

  if (!customerData) {
    redirect('/checkout')
  }

  // Get cart data
  const { items: cartItems, total } = await getCartData()

  if (cartItems.length === 0) {
    redirect('/carrito')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-accent-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <Link
              href="/checkout"
              className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 mb-4 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Volver a datos del cliente
            </Link>
            <h1 className="text-3xl font-bold text-neutral-900 mb-2">
              Revisar Pedido
            </h1>
            <p className="text-neutral-600">
              Verifica tus datos y productos antes de finalizar la compra
            </p>
          </div>

          {/* Progress Indicator */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center">
              <div className="flex items-center justify-center w-8 h-8 bg-green-600 text-white rounded-full text-sm font-semibold">
                ✓
              </div>
              <span className="ml-3 text-sm font-medium text-green-600">Datos del cliente</span>
            </div>
            <div className="w-16 h-0.5 bg-green-600 mx-4"></div>
            <div className="flex items-center">
              <div className="flex items-center justify-center w-8 h-8 bg-primary-600 text-white rounded-full text-sm font-semibold">
                2
              </div>
              <span className="ml-3 text-sm font-medium text-primary-600">Revisar y pagar</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Customer Data */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <User className="w-5 h-5 text-primary-600" />
                  <h2 className="text-xl font-semibold text-neutral-900">Datos del Cliente</h2>
                </div>
                <div className="space-y-3">
                  <div>
                    <span className="text-sm font-medium text-neutral-500">Nombre:</span>
                    <p className="text-neutral-900">{customerData.fullName}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-neutral-500">DNI:</span>
                    <p className="text-neutral-900">{customerData.dni}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-neutral-500">Email:</span>
                    <p className="text-neutral-900">{customerData.email}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-neutral-500">Teléfono:</span>
                    <p className="text-neutral-900">{customerData.phone}</p>
                  </div>
                  {customerData.message && (
                    <div>
                      <span className="text-sm font-medium text-neutral-500">Mensaje:</span>
                      <p className="text-neutral-900">{customerData.message}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <div className="flex items-center gap-3 mb-6">
                  <ShoppingBag className="w-5 h-5 text-primary-600" />
                  <h2 className="text-xl font-semibold text-neutral-900">Resumen del Pedido</h2>
                </div>

                {/* Cart Items */}
                <div className="space-y-4 mb-6">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex items-center gap-4 p-4 border border-neutral-200 rounded-lg">
                      {item.picture_url && (
                        <img
                          src={item.picture_url}
                          alt={item.title}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                      )}
                      <div className="flex-1">
                        <h3 className="font-medium text-neutral-900">{item.title}</h3>
                        <p className="text-sm text-neutral-600">
                          Cantidad: {item.quantity}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-neutral-900">
                          ${(item.unit_price * item.quantity).toLocaleString('es-AR')}
                        </p>
                        <p className="text-sm text-neutral-600">
                          ${item.unit_price.toLocaleString('es-AR')} c/u
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Total */}
                <div className="border-t border-neutral-200 pt-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-semibold text-neutral-900">Total:</span>
                    <span className="text-2xl font-bold text-primary-600">
                      ${total.toLocaleString('es-AR')}
                    </span>
                  </div>
                </div>

                {/* Payment Button */}
                <form action={processPayment} className="space-y-4">
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-primary-600 to-accent-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:from-primary-700 hover:to-accent-700 transition-all transform hover:scale-105 shadow-lg flex items-center justify-center gap-3"
                  >
                    <CreditCard className="w-5 h-5" />
                    Finalizar Compra con MercadoPago
                  </button>
                </form>

                {/* Security Note */}
                <div className="mt-4 p-4 bg-neutral-50 rounded-lg">
                  <p className="text-sm text-neutral-600 text-center">
                    🔒 Tu pago es procesado de forma segura por MercadoPago
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}