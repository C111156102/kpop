// 全站路由設定，負責頁面切換與路徑對應元件
// 1. 使用 CartProvider 提供全域購物車狀態
// 2. Router 包裹所有頁面，HeaderNav 為全站導覽列
// 3. Routes 設定各路徑對應的頁面元件
//    - /           首頁（Home）
//    - /products   商品列表
//    - /products/:id 商品詳情
//    - /cart       購物車
//    - /login      登入
//    - /register   註冊
//    - /checkout   結帳
//    - /orders     訂單查詢/歷史
//    - /contact    聯絡我們
// 4. 支援 SPA 頁面切換

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from '../components/Home';
import ProductList from '../components/ProductList';
import HeaderNav from '../components/HeaderNav';
import Cart from '../components/Cart';
import ProductDetail from '../components/ProductDetail';
import { CartProvider } from '../models/CartContext';
import Login from '../components/Login';
import Register from '../components/Register';
import Checkout from '../components/Checkout';
import OrderHistory from '../components/OrderHistory';
import ContactUs from '../components/ContactUs';

const AppRouter = () => (
  <CartProvider>
    <Router>
      <HeaderNav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/products/:id" element={<ProductDetail key={window.location.pathname} />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orders" element={<OrderHistory />} />
        <Route path="/contact" element={<ContactUs />} />
      </Routes>
    </Router>
  </CartProvider>
);

export default AppRouter;
