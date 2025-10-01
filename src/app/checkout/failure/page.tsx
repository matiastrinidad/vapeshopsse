import { XCircle, ArrowLeft, RefreshCw } from 'lucide-react'
import Link from 'next/link'

export default function CheckoutFailurePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-neutral-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="mb-6">
              <XCircle className="w-20 h-20 text-red-600 mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-neutral-900 mb-2">
                Pago No Completado
              </h1>
              <p className="text-neutral-600">
                Hubo un problema al procesar tu pago
              </p>
            </div>

            <div className="bg-red-50 rounded-lg p-6 mb-8">
              <h2 className="text-lg font-semibold text-red-800 mb-2">
                ¿Qué puedes hacer?
              </h2>
              <ul className="text-red-700 space-y-2 text-left">
                <li>• Verifica que tus datos de pago sean correctos</li>
                <li>• Asegúrate de tener fondos suficientes</li>
                <li>• Intenta con otro método de pago</li>
                <li>• Contacta a tu banco si el problema persiste</li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/checkout/review"
                className="flex-1 bg-gradient-to-r from-primary-600 to-accent-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-primary-700 hover:to-accent-700 transition-all flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Intentar de Nuevo
              </Link>
              <Link
                href="/carrito"
                className="flex-1 border-2 border-primary-600 text-primary-600 py-3 px-6 rounded-lg font-semibold hover:bg-primary-50 transition-all flex items-center justify-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Volver al Carrito
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}