// 右側滑出式購物車抽屜，快速檢視/移除商品、前往結帳
import React, { useContext } from 'react';
import { Drawer, List, Button, Typography } from 'antd';
import { CartContext } from '../models/CartContext';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const { Title } = Typography;

const CartDrawer = ({ visible, onClose }) => {
  // 取得多語言 t 函式
  const { t, i18n } = useTranslation();
  // 取得購物車內容與移除方法
  const { cart, removeFromCart } = useContext(CartContext);
  // 計算總金額
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <Drawer
      title={<span style={{ fontWeight: 'bold' }}>{t('cart')}</span>}
      placement="right"
      onClose={onClose}
      open={visible}
      width={340}
    >
      {/* 商品清單 */}
      <List
        dataSource={cart}
        renderItem={item => (
          <List.Item
            style={{ alignItems: 'center', padding: '8px 0', minHeight: 48 }}
          >
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <span style={{ fontWeight: 500 }}>{item.name[i18n.language]} x {item.qty} - NT${item.price * item.qty}</span>
              {/* 移除按鈕 */}
              <Button size="small" danger style={{ minWidth: 48, marginLeft: 8, textAlign: 'center', background: '#fff0f0', color: '#e91e63', border: '1.5px solid #e91e63', fontWeight: 500 }} onClick={() => removeFromCart(item.id)}>{t('remove')}</Button>
            </div>
          </List.Item>
        )}
        locale={{ emptyText: t('cart_empty') }}
      />
      {/* 總金額 */}
      <div style={{ margin: '24px 0', fontWeight: 'bold', fontSize: 18 }}>
        {t('total')}NT${total}
      </div>
      {/* 前往結帳按鈕 */}
      <Link to="/checkout">
        <Button type="primary" block disabled={cart.length === 0} onClick={onClose}>
          {t('go_checkout')}
        </Button>
      </Link>
    </Drawer>
  );
};

export default CartDrawer;
