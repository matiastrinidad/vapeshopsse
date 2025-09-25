"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ShoppingCart, Search, Menu, X, Zap, Home, Package, User, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/contexts/CartContext";
import { useSession, signOut } from "@/lib/auth-client";
import LoginModal from "./LoginModal";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const { state } = useCart();
  const { data: session } = useSession();
  const pathname = usePathname();

  const menuItems = [
    { name: "Inicio", href: "/", icon: Home },
    { name: "Todos los Productos", href: "/productos", icon: Package },
    { name: "Recargables", href: "/productos?category=rechargeable", icon: Zap },
    { name: "Desechables", href: "/productos?category=disposable", icon: Package },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.includes("/productos")) {
      if (href.includes("?category=")) {
        const category = href.split("?category=")[1];
        return pathname === "/productos" && typeof window !== 'undefined' && window.location.search.includes(category);
      }
      return pathname.startsWith("/productos");
    }
    return false;
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-neutral-800/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/">
            <motion.div
              className="flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="hidden sm:block text-2xl font-bold bg-gradient-to-r from-white via-primary-300 to-accent-300 bg-clip-text text-transparent">
                Vape Shop Cba
              </span>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                >
                  <motion.div
                    className={`flex items-center space-x-2 px-3 py-2 rounded-xl font-medium transition-colors relative ${
                      isActive(item.href)
                        ? 'text-primary-400 bg-primary-500/10'
                        : 'text-neutral-300 hover:text-primary-400 hover:bg-primary-500/5'
                    }`}
                    whileHover={{ y: -2 }}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden lg:block">{item.name}</span>
                    {isActive(item.href) && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
                      />
                    )}
                  </motion.div>
                </Link>
              );
            })}
          </nav>

          {/* Search, Cart, and User */}
          <div className="flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 text-neutral-400 hover:text-primary-400 transition-colors"
            >
              <Search className="w-5 h-5" />
            </motion.button>

            <Link href="/carrito">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="relative p-2 text-neutral-400 hover:text-primary-400 transition-colors"
              >
                <ShoppingCart className="w-5 h-5" />
                {state.itemCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-accent-500 to-accent-600 text-white text-xs rounded-full flex items-center justify-center font-medium"
                  >
                    {state.itemCount}
                  </motion.span>
                )}
              </motion.button>
            </Link>

            {/* User Menu */}
            {session ? (
              <div className="relative group">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center space-x-2 p-2 text-neutral-400 hover:text-primary-400 transition-colors"
                >
                  {session.user.image ? (
                    <div className="w-6 h-6 rounded-full overflow-hidden relative">
                      <Image
                        src={session.user.image}
                        alt={session.user.name || "User"}
                        fill
                        className="object-cover"
                        sizes="24px"
                      />
                    </div>
                  ) : (
                    <User className="w-5 h-5" />
                  )}
                  <span className="hidden lg:block text-sm font-medium">
                    {session.user.name?.split(' ')[0] || 'Usuario'}
                  </span>
                </motion.button>

                {/* Dropdown Menu */}
                <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-lg border border-neutral-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="p-3 border-b border-neutral-100">
                    <div className="text-sm font-medium text-neutral-800">
                      {session.user.name || 'Usuario'}
                    </div>
                    <div className="text-xs text-neutral-500">
                      {session.user.email}
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ backgroundColor: "#fef2f2" }}
                    onClick={() => signOut()}
                    className="w-full flex items-center space-x-2 p-3 text-left text-sm text-neutral-700 hover:text-red-600 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Cerrar Sesión</span>
                  </motion.button>
                </div>
              </div>
            ) : (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowLoginModal(true)}
                className="flex items-center space-x-2 px-3 py-2 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-lg text-sm font-medium shadow-md hover:shadow-lg transition-all"
              >
                <User className="w-4 h-4" />
                <span className="hidden sm:block">Iniciar Sesión</span>
              </motion.button>
            )}

            {/* Mobile menu button */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-neutral-400"
            >
              {isMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/95 backdrop-blur-md border-t border-neutral-800/50"
          >
            <div className="px-4 py-4 space-y-3">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <motion.div
                      className={`flex items-center space-x-3 py-2 px-3 rounded-lg font-medium transition-colors ${
                        isActive(item.href)
                          ? 'text-primary-400 bg-primary-500/10'
                          : 'text-neutral-300 hover:text-primary-400'
                      }`}
                      whileHover={{ x: 10 }}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{item.name}</span>
                    </motion.div>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Login Modal */}
      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
      />
    </motion.header>
  );
};

export default Header;