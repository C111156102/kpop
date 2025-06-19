// 訂單查詢/歷史頁，輸入訂單編號查詢，顯示訂單明細與狀態（多語言）
// 支援 localStorage 查詢、狀態標籤顏色與多語言

import React, { useState } from 'react';
import { List, Typography, Tag, Input, Button, Form } from 'antd';
import { useTranslation } from 'react-i18next';

const { Title } = Typography;

// 取得 localStorage 訂單資料
const getOrders = () => {
  try {
    const data = localStorage.getItem('orders');
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

const statusColor = status => {
  // 多語言狀態 key 支援
  const processing = ['處理中', 'order_processing', 'processing', '注文処理中', '처리중'];
  const completed = ['已完成', 'completed', '完了', '완료'];
  if (completed.includes(status)) return 'green';
  if (processing.includes(status)) return undefined; // 用自訂 style
  return 'blue';
};

const OrderHistory = () => {
  const { t } = useTranslation();
  const [orderId, setOrderId] = useState('');
  const [found, setFound] = useState(null);
  const [orders, setOrders] = useState(getOrders());

  const handleSearch = () => {
    const latestOrders = getOrders();
    setOrders(latestOrders);
    const result = latestOrders.find(o => o.id === orderId.trim());
    setFound(result || false);
  };

  return (
    <div style={{ maxWidth: 500, margin: '40px auto', background: '#fff', borderRadius: 8, boxShadow: '0 2px 8px #eee', padding: 32 }}>
      <Title level={2} style={{ textAlign: 'center', marginBottom: 32 }}>{t('order_history')}</Title>
      <Form layout="inline" style={{ justifyContent: 'center', marginBottom: 24, gap: 0 }} onFinish={handleSearch} className="order-search-form">
        <Form.Item style={{ marginRight: 0 }}>
          <Input
            placeholder={t('input_order_id')}
            value={orderId}
            onChange={e => setOrderId(e.target.value)}
            style={{ width: 220, height: 40, borderTopRightRadius: 0, borderBottomRightRadius: 0, fontSize: 16 }}
          />
        </Form.Item>
        <Form.Item style={{ marginLeft: 0 }}>
          <Button
            type="primary"
            htmlType="submit"
            style={{
              height: 40,
              width: 64,
              borderTopLeftRadius: 0,
              borderBottomLeftRadius: 0,
              fontWeight: 'bold',
              fontSize: 16,
              marginLeft: 0
            }}
          >{t('search')}</Button>
        </Form.Item>
      </Form>
      {found === null ? (
        <List
          bordered
          dataSource={orders}
          renderItem={order => (
            <List.Item>
              <div style={{ width: '100%' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>{t('order_id')}：{order.id}</span>
                  <Tag color={statusColor(order.status)}
                    style={['處理中','order_processing','processing','注文処理中','처리중'].includes(order.status) ? { background: '#fff8ee', color: '#e67c17', border: '1.5px solid #e67c17', fontWeight: 500, fontSize: 15, padding: '2px 12px', borderRadius: 6 } : {}}>
                    {t(order.status === '處理中' || order.status === 'processing' || order.status === '注文処理中' || order.status === '처리중' ? 'status_processing' : order.status)}
                  </Tag>
                </div>
                <div>{t('order_date')}：{order.date}</div>
                <div>{t('order_items')}：{order.items.map(i => `${i.name} x${i.qty}`).join('、')}</div>
                <div>{t('order_total')}：NT${order.total}</div>
              </div>
            </List.Item>
          )}
          locale={{ emptyText: '目前沒有訂單' }}
        />
      ) : found ? (
        <div style={{ marginTop: 24 }}>
          <Tag color={statusColor(found.status)}
            style={['處理中','order_processing','processing','注文処理中','처리중'].includes(found.status) ? { background: '#fff8ee', color: '#e67c17', border: '1.5px solid #e67c17', fontWeight: 500, fontSize: 15, padding: '2px 12px', borderRadius: 6 } : {}}>
            {t(found.status === '處理中' || found.status === 'processing' || found.status === '注文処理中' || found.status === '처리중' ? 'status_processing' : found.status)}
          </Tag>
          <div>{t('order_id')}：{found.id}</div>
          <div>{t('order_date')}：{found.date}</div>
          <div>{t('order_items')}：{found.items.map(i => `${i.name} x${i.qty}`).join('、')}</div>
          <div>{t('order_total')}：NT${found.total}</div>
        </div>
      ) : (
        <div style={{ color: 'red', marginTop: 24 }}>{t('order_not_found')}</div>
      )}
    </div>
  );
};

export default OrderHistory;
