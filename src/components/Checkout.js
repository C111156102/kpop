// 結帳頁面，顯示購物車明細、填寫收件人資料、送出訂單（寫入 localStorage）
// 表單驗證、送出後清空購物車

import React, { useContext } from 'react';
import { Formik, Form, Field } from 'formik';
import { Input, Button, Typography, List, message } from 'antd';
import * as Yup from 'yup';
import { CartContext } from '../models/CartContext';
import { useTranslation } from 'react-i18next';

const { Title } = Typography;

const Checkout = () => {
  const { t, i18n } = useTranslation();
  const { cart } = useContext(CartContext);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div style={{ maxWidth: 500, margin: '40px auto' }}>
      <Title level={2}>{t('checkout')}</Title>
      <List
        bordered
        dataSource={cart}
        renderItem={item => (
          <List.Item>
            {item.name && typeof item.name === 'object' ? item.name[i18n.language] : item.name} x {item.qty} - NT${item.price * item.qty}
          </List.Item>
        )}
        locale={{ emptyText: t('cart_empty') }}
      />
      <div style={{ margin: '24px 0', fontWeight: 'bold', fontSize: 18 }}>
        {t('total')}：NT${total}
      </div>
      <Formik
        initialValues={{ name: '', address: '', phone: '' }}
        validationSchema={Yup.object({
          name: Yup.string().required(t('required')),
          address: Yup.string().required(t('required')),
          phone: Yup.string().required(t('required')),
        })}
        onSubmit={(values, { resetForm }) => {
          // 產生訂單資料
          const order = {
            id: `${new Date().getFullYear()}${(new Date().getMonth()+1).toString().padStart(2,'0')}${new Date().getDate().toString().padStart(2,'0')}${Math.floor(1000 + Math.random() * 9000)}`,
            date: new Date().toISOString().slice(0, 10),
            status: i18n.language === 'zh' ? '處理中'
              : i18n.language === 'en' ? 'order_processing'
              : i18n.language === 'ja' ? '注文処理中'
              : i18n.language === 'ko' ? '처리중'
              : '處理中',
            items: cart.map(item => ({ name: item.name && typeof item.name === 'object' ? item.name[i18n.language] : item.name, qty: item.qty })),
            total,
            name: values.name,
            address: values.address,
            phone: values.phone,
          };
          // 讀取現有訂單
          const orders = JSON.parse(localStorage.getItem('orders') || '[]');
          orders.unshift(order); // 新訂單放最前面
          localStorage.setItem('orders', JSON.stringify(orders));
          message.success(t('order_submitted'));
          resetForm();
        }}
      >
        {({ errors, touched }) => (
          <Form>
            <div style={{ marginBottom: 16 }}>
              <Field name="name" as={Input} placeholder={t('recipient_name')} />
              {touched.name && errors.name && <div style={{ color: 'red' }}>{errors.name}</div>}
            </div>
            <div style={{ marginBottom: 16 }}>
              <Field name="address" as={Input} placeholder={t('recipient_address')} />
              {touched.address && errors.address && <div style={{ color: 'red' }}>{errors.address}</div>}
            </div>
            <div style={{ marginBottom: 16 }}>
              <Field name="phone" as={Input} placeholder={t('recipient_phone')} />
              {touched.phone && errors.phone && <div style={{ color: 'red' }}>{errors.phone}</div>}
            </div>
            <Button type="primary" htmlType="submit" block disabled={cart.length === 0}>{t('submit')}</Button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default Checkout;
