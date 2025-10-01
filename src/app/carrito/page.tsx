"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/contexts/CartContext";
import { useSession } from "@/lib/auth-client";
import { Minus, Plus, X, ShoppingBag, ArrowLeft, Truck, Shield, CreditCard, Lock } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import LoginModal from "@/components/LoginModal";

export default function CartPage() {
  const { state, updateQuantity, removeItem, clearCart } = useCart();
  const { data: session, isPending } = useSession();
  const [showLoginModal, setShowLoginModal] = useState(false);

  const handleQuantityChange = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  // AUTHENTICATION TEMPORARILY DISABLED
  // Show loading state while checking authentication
  // if (isPending) {
  //   return (
  //     <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-primary-50/30 pt-24 pb-16">
  //       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
  //         <div className="flex items-center justify-center py-16">
  //           <motion.div
  //             animate={{ rotate: 360 }}
  //             transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
  //             className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full"
  //           />
  //         </div>
  //       </div>
  //     </div>
  //   );
  // }

  // Show login requirement if user is not authenticated
  // if (!session) {
  //   return (
  //     <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-primary-50/30 pt-24 pb-16">
  //       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
  //         <motion.div
  //           initial={{ opacity: 0, y: 20 }}
  //           animate={{ opacity: 1, y: 0 }}
  //           className="text-center py-16"
  //         >
  //           <motion.div
  //             initial={{ scale: 0.8 }}
  //             animate={{ scale: 1 }}
  //             transition={{ delay: 0.2 }}
  //             className="w-24 h-24 mx-auto mb-8 bg-gradient-to-br from-accent-100 to-primary-100 rounded-3xl flex items-center justify-center"
  //           >
  //             <Lock className="w-12 h-12 text-primary-600" />
  //           </motion.div>

  //           <h1 className="text-3xl font-bold text-neutral-800 mb-4">
  //             Inicia sesión para ver tu carrito
  //           </h1>

  //           <p className="text-lg text-neutral-600 mb-8 max-w-md mx-auto">
  //             Para acceder a tu carrito de compras y realizar pedidos, necesitas iniciar sesión en tu cuenta.
  //           </p>

  //           <div className="space-y-4">
  //             <motion.button
  //               whileHover={{ scale: 1.05 }}
  //               whileTap={{ scale: 0.95 }}
  //               onClick={() => setShowLoginModal(true)}
  //               className="bg-gradient-to-r from-primary-500 to-accent-500 text-white px-8 py-4 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
  //             >
  //               Iniciar Sesión
  //             </motion.button>

  //             <div>
  //               <Link href="/productos">
  //                 <motion.button
  //                   whileHover={{ scale: 1.05 }}
  //                   whileTap={{ scale: 0.95 }}
  //                   className="text-primary-600 hover:text-primary-700 font-medium transition-colors"
  //                 >
  //                   o continúa explorando productos
  //                 </motion.button>
  //               </Link>
  //             </div>
  //           </div>
  //         </motion.div>
  //       </div>

  //       <LoginModal
  //         isOpen={showLoginModal}
  //         onClose={() => setShowLoginModal(false)}
  //       />
  //     </div>
  //   );
  // }

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-primary-50/30 pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
              className="w-24 h-24 mx-auto mb-8 bg-gradient-to-br from-primary-100 to-accent-100 rounded-3xl flex items-center justify-center"
            >
              <ShoppingBag className="w-12 h-12 text-primary-600" />
            </motion.div>

            <h1 className="text-3xl font-bold text-neutral-800 mb-4">
              Tu carrito está vacío
            </h1>

            <p className="text-lg text-neutral-600 mb-8 max-w-md mx-auto">
              ¡Descubre nuestra increíble selección de vapes y encuentra tu sabor favorito!
            </p>

            <Link href="/productos">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-primary-500 to-accent-500 text-white px-8 py-4 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Explorar Productos
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-primary-50/30 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link
            href="/productos"
            className="inline-flex items-center text-primary-600 hover:text-primary-700 transition-colors mb-4 group"
          >
            <ArrowLeft className="w-5 h-5 mr-2 transition-transform group-hover:-translate-x-1" />
            Seguir Comprando
          </Link>

          <div className="flex items-center justify-between">
            <h1 className="text-4xl font-bold">
              <span className="bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                Tu Carrito
              </span>
            </h1>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={clearCart}
              className="text-red-500 hover:text-red-600 transition-colors text-sm font-medium"
            >
              Limpiar carrito
            </motion.button>
          </div>

          <p className="text-neutral-600 mt-2">
            {state.itemCount} {state.itemCount === 1 ? 'producto' : 'productos'} en tu carrito
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence mode="popLayout">
              {state.items.map((item, index) => (
                <motion.div
                  key={item.product.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20, scale: 0.95 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center space-x-6">
                    {/* Product Image */}
                    <div className="flex-shrink-0 w-24 h-24 relative rounded-xl overflow-hidden">
                      {item.product.image && item.product.image.trim() !== "" ? (
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                          sizes="96px"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-neutral-200 to-neutral-300 flex items-center justify-center">
                          <span className="text-2xl">📱</span>
                        </div>
                      )}
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-neutral-800 text-lg">
                        {item.product.brand}
                      </h3>

                      {item.product.flavors && item.product.flavors.length > 0 && (
                        <p className="text-neutral-600 text-sm">
                          {item.product.flavors.slice(0, 2).join(", ")}
                          {item.product.flavors.length > 2 && ` +${item.product.flavors.length - 2} más`}
                        </p>
                      )}

                      {item.product.puffCount && (
                        <p className="text-neutral-500 text-sm">
                          {item.product.puffCount.toLocaleString()} puffs
                        </p>
                      )}

                      <div className="flex items-center justify-between mt-4">
                        {/* Quantity Controls */}
                        <div className="flex items-center space-x-3">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleQuantityChange(item.product.id, item.quantity - 1)}
                            className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </motion.button>

                          <span className="w-12 text-center font-semibold">
                            {item.quantity}
                          </span>

                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleQuantityChange(item.product.id, item.quantity + 1)}
                            className="w-8 h-8 rounded-full bg-primary-100 hover:bg-primary-200 text-primary-600 flex items-center justify-center transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </motion.button>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                          <div className="text-lg font-bold text-neutral-800">
                            ${(item.product.price * item.quantity).toLocaleString('es-AR')}
                          </div>
                          <div className="text-sm text-neutral-500">
                            ${item.product.price.toLocaleString('es-AR')} c/u
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Remove Button */}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => removeItem(item.product.id)}
                      className="p-2 text-neutral-400 hover:text-red-500 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl p-6 shadow-sm sticky top-24"
            >
              <h2 className="text-xl font-bold mb-6">Resumen del pedido</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-neutral-600">
                  <span>Subtotal ({state.itemCount} productos)</span>
                  <span>${state.total.toLocaleString('es-AR')}</span>
                </div>

                <div className="flex justify-between text-neutral-600">
                  <span>Envío</span>
                  <span className="text-green-600 font-medium">Gratis</span>
                </div>

                <div className="border-t border-neutral-200 pt-4">
                  <div className="flex justify-between text-xl font-bold">
                    <span>Total</span>
                    <span className="text-primary-600">${state.total.toLocaleString('es-AR')}</span>
                  </div>
                </div>
              </div>

              <Link href="/checkout">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-primary-500 to-accent-500 text-white py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 mb-4"
                >
                  Proceder al pago
                </motion.button>
              </Link>

              {/* Trust Badges */}
              <div className="space-y-3 pt-4 border-t border-neutral-200">
                <div className="flex items-center space-x-3 text-sm text-neutral-600">
                  <Truck className="w-5 h-5 text-green-500" />
                  <span>Envío gratuito en pedidos +$15,000</span>
                </div>

                <div className="flex items-center space-x-3 text-sm text-neutral-600">
                  <Shield className="w-5 h-5 text-blue-500" />
                  <span>Compra 100% segura</span>
                </div>

                <div className="flex items-center space-x-3 text-sm text-neutral-600">
                  <CreditCard className="w-5 h-5 text-purple-500" />
                  <span>Múltiples métodos de pago</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}