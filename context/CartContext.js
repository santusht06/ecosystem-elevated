"use client";

import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load cart from LocalStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("aura_shopping_bag");
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error("Error loading cart data:", e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save cart to LocalStorage on modifications
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("aura_shopping_bag", JSON.stringify(cart));
      // Trigger a custom event for any vanilla scripts if needed
      window.dispatchEvent(new Event("cart_updated"));
    }
  }, [cart, isLoaded]);

  const addToCart = (product, color, size, quantity = 1) => {
    setCart((prevCart) => {
      // Find if item with same ID, selected color, and selected size already exists
      const existingItemIndex = prevCart.findIndex(
        (item) =>
          item.id === product.id &&
          item.color?.name === color?.name &&
          item.size === size
      );

      if (existingItemIndex > -1) {
        // Increment quantity of existing match
        const newCart = [...prevCart];
        newCart[existingItemIndex].quantity += quantity;
        return newCart;
      } else {
        // Add as a new distinct bag item
        return [
          ...prevCart,
          {
            id: product.id,
            name: product.name,
            price: product.price,
            tagline: product.tagline,
            category: product.category,
            image: product.image,
            color: color || null,
            size: size || null,
            quantity: quantity,
          },
        ];
      }
    });
  };

  const removeFromCart = (productId, colorName, size) => {
    setCart((prevCart) =>
      prevCart.filter(
        (item) =>
          !(
            item.id === productId &&
            item.color?.name === colorName &&
            item.size === size
          )
      )
    );
  };

  const updateQuantity = (productId, colorName, size, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId, colorName, size);
      return;
    }

    setCart((prevCart) =>
      prevCart.map((item) => {
        if (
          item.id === productId &&
          item.color?.name === colorName &&
          item.size === size
        ) {
          return { ...item, quantity: newQuantity };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartSubtotal,
        isLoaded,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
