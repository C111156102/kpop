// 購物車全域狀態管理，提供加入/移除購物車功能
import React, { createContext, useState } from 'react';

// 建立 Context
export const CartContext = createContext();

// 提供購物車狀態與操作方法
export const CartProvider = ({ children }) => {
  // 購物車內容 state
  const [cart, setCart] = useState([]);

  // 加入商品到購物車（若已存在則數量+1）
  const addToCart = (product) => {
    setCart(prev => {
      const exist = prev.find(item => item.id === product.id);
      if (exist) {
        return prev.map(item =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  // 從購物車移除商品
  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};
