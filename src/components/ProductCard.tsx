"use client";

import React from "react";
import { motion } from "framer-motion";
import { Eye, Star, Zap } from "lucide-react";
import { Product } from "@/types/product";
import Image from "next/image";
import AddToCartButton from "./AddToCartButton";

interface ProductCardProps {
  product: Product;
  index: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, index }) => {

  // Function to get emoji based on flavor name
  const getFlavorEmoji = (flavor: string): string => {
    const flavorLower = flavor.toLowerCase();

    if (flavorLower.includes('mint') || flavorLower.includes('menta')) return '🌿';
    if (flavorLower.includes('watermelon') || flavorLower.includes('sandía')) return '🍉';
    if (flavorLower.includes('strawberry') || flavorLower.includes('fresa')) return '🍓';
    if (flavorLower.includes('grape') || flavorLower.includes('uva')) return '🍇';
    if (flavorLower.includes('kiwi')) return '🥝';
    if (flavorLower.includes('mango')) return '🥭';
    if (flavorLower.includes('peach') || flavorLower.includes('durazno')) return '🍑';
    if (flavorLower.includes('apple') || flavorLower.includes('manzana')) return '🍎';
    if (flavorLower.includes('banana') || flavorLower.includes('plátano')) return '🍌';
    if (flavorLower.includes('cherry') || flavorLower.includes('cereza')) return '🍒';
    if (flavorLower.includes('lemon') || flavorLower.includes('limón')) return '🍋';
    if (flavorLower.includes('orange') || flavorLower.includes('naranja')) return '🍊';
    if (flavorLower.includes('berry') || flavorLower.includes('mora')) return '🫐';
    if (flavorLower.includes('ice') || flavorLower.includes('hielo')) return '❄️';
    if (flavorLower.includes('cola')) return '🥤';
    if (flavorLower.includes('coffee') || flavorLower.includes('café')) return '☕';
    if (flavorLower.includes('vanilla') || flavorLower.includes('vainilla')) return '🍦';
    if (flavorLower.includes('chocolate')) return '🍫';
    if (flavorLower.includes('cream') || flavorLower.includes('crema')) return '🥛';

    return '🌸'; // Default emoji
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-neutral-100 overflow-hidden relative"
    >
      {/* Product image */}
      <div className="relative h-72 overflow-hidden bg-gradient-to-br from-neutral-50 to-neutral-100">
        <motion.div
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="w-full h-full relative"
        >
          {product.image && product.image.trim() !== "" ? (
            <Image
              src={product.image}
              alt={product.name}
              className="object-cover group-hover:brightness-105"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority={index < 4}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-neutral-200 to-neutral-300 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-2">📱</div>
                <div className="text-sm text-neutral-600 font-medium">Imagen no disponible</div>
              </div>
            </div>
          )}
        </motion.div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Stock status - Floating Badge */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 + index * 0.1 }}
          className="absolute top-4 left-4 z-10"
        >
          <span
            className={`px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md border shadow-lg ${
              product.inStock
                ? "bg-emerald-400/90 text-white border-emerald-300"
                : "bg-red-400/90 text-white border-red-300"
            }`}
          >
            {product.inStock ? "En Stock" : "Agotado"}
          </span>
        </motion.div>

        {/* Category Badge */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3 + index * 0.1 }}
          className="absolute top-4 right-4 z-10"
        >
          <div className="bg-gradient-to-r from-primary-500 to-accent-500 text-white px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg">
            {product.category}
          </div>
        </motion.div>

        {/* Quick View Button - Appears on Hover */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white"
        >
          <Eye className="w-5 h-5 text-neutral-700" />
        </motion.button>
      </div>

      {/* Product info */}
      <div className="p-6">
        {/* Brand */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-bold text-primary-600 uppercase tracking-wide">
            {product.brand}
          </span>
          {product.rating && (
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-sm text-neutral-600 font-medium">
                {product.rating}
              </span>
            </div>
          )}
        </div>

        {/* Product Name */}
        <h3 className="text-lg font-bold text-neutral-800 mb-3 line-clamp-2 group-hover:text-primary-600 transition-colors">
          {product.name}
        </h3>

        {/* Flavors with emojis */}
        {product.flavors && product.flavors.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {product.flavors.slice(0, 3).map((flavor, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="flex items-center space-x-1 px-3 py-1.5 bg-gradient-to-r from-primary-50 to-accent-50 border border-primary-100 rounded-full group-hover:bg-gradient-to-r group-hover:from-primary-100 group-hover:to-accent-100 transition-all"
                title={flavor}
              >
                <span className="text-sm">{getFlavorEmoji(flavor)}</span>
                <span className="text-xs text-neutral-700 font-medium">
                  {flavor}
                </span>
              </motion.div>
            ))}
            {product.flavors.length > 3 && (
              <div className="flex items-center px-3 py-1.5 bg-neutral-100 rounded-full">
                <span className="text-xs text-neutral-500 font-medium">
                  +{product.flavors.length - 3} más
                </span>
              </div>
            )}
          </div>
        )}

        {/* Puff count with icon */}
        {product.puffCount && (
          <div className="flex items-center space-x-2 text-neutral-600 mb-4">
            <Zap className="w-4 h-4 text-accent-500" />
            <span className="text-sm font-medium">
              {product.puffCount.toLocaleString()} puffs
            </span>
          </div>
        )}

        {/* Price and actions */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-neutral-800">
                ${product.price > 0 ? product.price.toLocaleString('es-AR') : 'Consultar'}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-sm text-neutral-500 line-through">
                  ${product.originalPrice.toLocaleString('es-AR')}
                </span>
              )}
            </div>

            {/* Discount Badge */}
            {product.originalPrice && product.originalPrice > product.price && (
              <motion.div
                initial={{ scale: 0, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                className="bg-red-100 text-red-700 px-2 py-1 rounded-lg text-xs font-bold"
              >
                -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
              </motion.div>
            )}
          </div>

          {/* Add to Cart Button */}
          <AddToCartButton product={product} variant="large" />
        </div>
      </div>

      {/* Decorative floating elements */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-8 right-8 w-6 h-6 bg-gradient-to-r from-primary-200 to-accent-200 rounded-full blur-sm opacity-30"
      />

      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          rotate: [360, 180, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute bottom-20 left-8 w-4 h-4 bg-gradient-to-r from-accent-200 to-primary-200 rounded-full blur-sm opacity-20"
      />
    </motion.div>
  );
};

export default ProductCard;