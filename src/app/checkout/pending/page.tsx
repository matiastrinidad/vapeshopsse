import { Clock, Home, Mail } from 'lucide-react'
import Link from 'next/link'

export default function CheckoutPendingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-primary-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="mb-6">
              <Clock className="w-20 h-20 text-yellow-600 mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-neutral-900 mb-2">
                Pago Pendiente
              </h1>
              <p className="text-neutral-600">
                Tu pago está siendo procesado
              </p>
            </div>

            <div className="bg-yellow-50 rounded-lg p-6 mb-8">
              <h2 className="text-lg font-semibold text-yellow-800 mb-2">
                ¿Qué significa esto?
              </h2>
              <ul className="text-yellow-700 space-y-2 text-left">
                <li>• Tu pago está siendo verificado por MercadoPago</li>
                <li>• Recibirás una notificación cuando se confirme</li>
                <li>• Esto puede tomar unos minutos</li>
                <li>• No es necesario que hagas nada más</li>
              </ul>
            </div>

            <div className="bg-neutral-50 rounded-lg p-4 mb-8">
              <div className="flex items-center justify-center gap-2 text-neutral-600">
                <Mail className="w-4 h-4" />
                <span className="text-sm">
                  Te notificaremos por email cuando se confirme tu pago
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/"
                className="flex-1 bg-gradient-to-r from-primary-600 to-accent-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-primary-700 hover:to-accent-700 transition-all flex items-center justify-center gap-2"
              >
                <Home className="w-4 h-4" />
                Volver al Inicio
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}