// 全站頂部導覽列，含 Logo、主選單（多語言）、搜尋框、語言切換、購物車、登入/登出
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, Dropdown, Button, Select } from 'antd';
import { ShoppingCartOutlined, UserOutlined, GlobalOutlined } from '@ant-design/icons';
import { useTranslation } from 'react-i18next';

import Logo from './Logo';
import CartDrawer from './CartDrawer';
import SearchBar from './SearchBar';
import AuthModal from './AuthModal';

const HeaderNav = () => {
  // 控制購物車抽屜、登入彈窗顯示
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  // 取得目前登入使用者
  const [currentUser, setCurrentUser] = useState(localStorage.getItem('currentUser'));
  // 取得多語言 t 函式
  const { i18n, t } = useTranslation();
  // 團體分類下拉選單
  const artistMenuItems = [
    { key: 'boygroup', label: <Link to="/products?groupType=boy">{t('boy_group')}</Link> },
    { key: 'girlgroup', label: <Link to="/products?groupType=girl">{t('girl_group')}</Link> },
  ];
  // 商品分類下拉選單
  const merchMenuItems = [
    { key: 'album', label: <Link to="/products?category=album">{t('category_album')}</Link> },
    { key: 'lightstick', label: <Link to="/products?category=lightstick">{t('category_lightstick')}</Link> },
    { key: 'clothes', label: <Link to="/products?category=clothes">{t('category_clothes')}</Link> },
    { key: 'photobook', label: <Link to="/products?category=photobook">{t('category_photobook')}</Link> },
  ];

  const langOptions = [
    { value: 'zh', label: '中文' },
    { value: 'en', label: 'English' },
    { value: 'ja', label: '日本語' },
    { value: 'ko', label: '한국어' },
  ];

  // 監聽登入/登出事件，更新登入狀態
  useEffect(() => {
    const onStorage = () => setCurrentUser(localStorage.getItem('currentUser'));
    const onLogin = () => setCurrentUser(localStorage.getItem('currentUser'));
    window.addEventListener('storage', onStorage);
    window.addEventListener('login', onLogin);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('login', onLogin);
    };
  }, []);

  // 登出
  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
  };

  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      background: '#fff', borderBottom: '1px solid #eee', padding: '0 32px', position: 'sticky', top: 0, zIndex: 100
    }}>
      <Logo />
      <Menu
        mode="horizontal"
        theme="light"
        style={{ flex: 1, marginLeft: 32, fontSize: 18, border: 'none', background: 'none' }}
        items={[
          { key: 'home', label: <Link to="/">{t('home_title') || '首頁'}</Link> },
          {
            key: 'artist',
            label: <Dropdown menu={{ items: artistMenuItems }} placement="bottom"><span>{t('group_category') || '團體分類'}</span></Dropdown>,
          },
          {
            key: 'merch',
            label: <Dropdown menu={{ items: merchMenuItems }} placement="bottom"><span>{t('product_category') || '商品分類'}</span></Dropdown>,
          },
          { key: 'products', label: <Link to="/products">{t('all_products') || '全部商品'}</Link> },
          { key: 'orders', label: <Link to="/orders">{t('order_history') || '訂單查詢'}</Link> },
          { key: 'contact', label: <Link to="/contact">{t('contact_us') || '聯絡我們'}</Link> },
        ]}
      />
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <SearchBar />
        <Select
          value={i18n.language}
          onChange={lng => i18n.changeLanguage(lng)}
          options={langOptions}
          style={{ width: 100 }}
          suffixIcon={<GlobalOutlined />}
        />
        <ShoppingCartOutlined style={{ fontSize: 26, cursor: 'pointer' }} onClick={() => setCartOpen(true)} />
        {currentUser ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ color: '#e91e63', fontWeight: 'bold' }}>{currentUser}</span>
            <Button size="small" onClick={handleLogout}>{t('logout') || '登出'}</Button>
          </div>
        ) : (
          <UserOutlined style={{ fontSize: 26, cursor: 'pointer' }} onClick={() => setAuthOpen(true)} />
        )}
      </div>
      <CartDrawer visible={cartOpen} onClose={() => setCartOpen(false)} />
      <AuthModal visible={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  );
};

export default HeaderNav;
