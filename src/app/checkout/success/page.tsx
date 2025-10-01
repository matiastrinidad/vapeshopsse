'use client'

import { CheckCircle, Home, ShoppingBag, Package, Mail } from 'lucide-react'
import Link from 'next/link'
import { useCart } from '@/contexts/CartContext'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'

export default function CheckoutSuccessPage() {
  const { clearCart } = useCart()
  const searchParams = useSearchParams()
  const [orderDetails, setOrderDetails] = useState<{
    paymentId?: string
    externalReference?: string
    status?: string
  }>({})

  useEffect(() => {
    // Clear cart on success
    clearCart()

    // Get order details from URL params
    const paymentId = searchParams.get('payment_id')
    const externalReference = searchParams.get('external_reference')
    const status = searchParams.get('collection_status')

    setOrderDetails({
      paymentId,
      externalReference: externalReference || undefined,
      status: status || undefined,
    })
  }, [clearCart, searchParams])
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-primary-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-xl p-8"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="mb-6"
            >
              <CheckCircle className="w-20 h-20 text-green-600 mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-neutral-900 mb-2">
                ¡Pago Exitoso!
              </h1>
              <p className="text-neutral-600">
                Tu pedido ha sido procesado correctamente
              </p>
            </motion.div>

            {/* Order Details */}
            {orderDetails.paymentId && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="bg-neutral-50 rounded-lg p-4 mb-6"
              >
                <h3 className="font-semibold text-neutral-800 mb-2">Detalles del Pago</h3>
                <div className="text-sm text-neutral-600 space-y-1">
                  <p><span className="font-medium">ID de Pago:</span> {orderDetails.paymentId}</p>
                  {orderDetails.externalReference && (
                    <p><span className="font-medium">Referencia:</span> {orderDetails.externalReference}</p>
                  )}
                  {orderDetails.status && (
                    <p><span className="font-medium">Estado:</span> {orderDetails.status}</p>
                  )}
                </div>
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="bg-green-50 rounded-lg p-6 mb-8"
            >
              <h2 className="text-lg font-semibold text-green-800 mb-4 flex items-center justify-center gap-2">
                <Package className="w-5 h-5" />
                ¿Qué sigue ahora?
              </h2>
              <ul className="text-green-700 space-y-3 text-left">
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  Recibirás un email con los detalles de tu compra
                </li>
                <li className="flex items-center gap-3">
                  <Package className="w-4 h-4 flex-shrink-0" />
                  Nos pondremos en contacto contigo para coordinar la entrega
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 flex-shrink-0" />
                  Tu pedido está siendo procesado por nuestro equipo
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="/"
                className="flex-1 bg-gradient-to-r from-primary-600 to-accent-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-primary-700 hover:to-accent-700 transition-all flex items-center justify-center gap-2"
              >
                <Home className="w-4 h-4" />
                Volver al Inicio
              </Link>
              <Link
                href="/productos"
                className="flex-1 border-2 border-primary-600 text-primary-600 py-3 px-6 rounded-lg font-semibold hover:bg-primary-50 transition-all flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                Seguir Comprando
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}