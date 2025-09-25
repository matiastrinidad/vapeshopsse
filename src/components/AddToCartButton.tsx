"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Check } from "lucide-react";
import { Product } from "@/types/product";
import { useCart } from "@/contexts/CartContext";

interface AddToCartButtonProps {
  product: Product;
  variant?: "default" | "large" | "compact";
  className?: string;
}

const AddToCartButton: React.FC<AddToCartButtonProps> = ({
  product,
  variant = "default",
  className = ""
}) => {
  const [isAdded, setIsAdded] = useState(false);
  const { addItem } = useCart();

  const handleAddToCart = () => {
    if (!product.inStock) return;

    addItem(product);
    setIsAdded(true);

    // Reset the animation after 2 seconds
    setTimeout(() => setIsAdded(false), 2000);
  };

  const getVariantStyles = () => {
    switch (variant) {
      case "large":
        return {
          container: "w-full py-4 px-6 text-base font-semibold",
          icon: "w-5 h-5",
          text: "text-base"
        };
      case "compact":
        return {
          container: "px-3 py-2 text-sm font-medium",
          icon: "w-4 h-4",
          text: "text-sm"
        };
      default:
        return {
          container: "px-4 py-2.5 text-sm font-semibold",
          icon: "w-4 h-4",
          text: "text-sm"
        };
    }
  };

  const styles = getVariantStyles();

  return (
    <motion.button
      whileHover={product.inStock ? { scale: 1.02, y: -1 } : {}}
      whileTap={product.inStock ? { scale: 0.98 } : {}}
      onClick={handleAddToCart}
      disabled={!product.inStock}
      className={`
        ${styles.container}
        relative overflow-hidden rounded-xl font-semibold transition-all duration-300
        flex items-center justify-center space-x-2
        ${product.inStock
          ? isAdded
            ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/25"
            : "bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/30"
          : "bg-neutral-200 text-neutral-500 cursor-not-allowed"
        }
        ${className}
      `}
    >
      {/* Background Animation */}
      {product.inStock && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"
          initial={{ x: "-100%" }}
          whileHover={{ x: "100%" }}
          transition={{ duration: 0.6 }}
        />
      )}

      {/* Icon with Animation */}
      <motion.div
        animate={isAdded ? { scale: [1, 1.2, 1], rotate: [0, 360] } : {}}
        transition={{ duration: 0.6 }}
      >
        {!product.inStock ? (
          <ShoppingCart className={`${styles.icon} opacity-50`} />
        ) : isAdded ? (
          <Check className={styles.icon} />
        ) : (
          <ShoppingCart className={styles.icon} />
        )}
      </motion.div>

      {/* Text with Animation */}
      <motion.span
        className={styles.text}
        initial={false}
        animate={isAdded ? { scale: [1, 1.1, 1] } : {}}
        transition={{ duration: 0.4 }}
      >
        {!product.inStock ? "Agotado" : isAdded ? "¡Agregado!" : "Agregar"}
      </motion.span>

      {/* Success Particles */}
      {isAdded && product.inStock && (
        <>
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              initial={{
                x: 0,
                y: 0,
                opacity: 1,
                scale: 1
              }}
              animate={{
                x: (Math.random() - 0.5) * 60,
                y: (Math.random() - 0.5) * 60,
                opacity: 0,
                scale: 0
              }}
              transition={{
                duration: 0.6,
                delay: i * 0.1,
                ease: "easeOut"
              }}
            />
          ))}
        </>
      )}
    </motion.button>
  );
};

export default AddToCartButton;