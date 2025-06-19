// 購物車頁面，顯示已加入商品、數量、金額、移除功能
import React, { useContext } from 'react';
import { List, Button, Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import { CartContext } from '../models/CartContext';

const { Title } = Typography;

const Cart = () => {
  // 取得多語言 t 函式
  const { t, i18n } = useTranslation();
  // 取得購物車內容與移除方法
  const { cart, removeFromCart } = useContext(CartContext);
  // 計算總金額
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div style={{ padding: 24 }}>
      {/* 標題 */}
      <Title level={2}>{t('cart')}</Title>
      {/* 商品清單 */}
      <List
        bordered
        dataSource={cart}
        renderItem={item => (
          <List.Item
            actions={[
              <Button danger onClick={() => removeFromCart(item.id)}>{t('remove')}</Button>
            ]}
          >
            {/* 顯示商品名稱、數量、金額 */}
            {item.name[i18n.language]} x {item.qty} - NT${item.price * item.qty}
          </List.Item>
        )}
        locale={{ emptyText: t('cart_empty') }}
      />
      {/* 總金額 */}
      <div style={{ marginTop: 24, fontWeight: 'bold', fontSize: 18 }}>
        {t('total')}NT${total}
      </div>
    </div>
  );
};

export default Cart;
