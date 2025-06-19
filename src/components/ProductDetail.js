// 商品詳情頁，顯示單一商品資訊、圖片、數量調整、加入購物車
import React, { useContext, useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Card, Button, InputNumber, message } from 'antd';
import { products } from '../models/products';
import { CartContext } from '../models/CartContext';
import { useTranslation } from 'react-i18next';

const ProductDetail = () => {
  // 取得商品 id
  const { id } = useParams();
  // 取得加入購物車方法
  const { addToCart } = useContext(CartContext);
  // 取得多語言
  const { i18n } = useTranslation();
  // 當前商品資料
  const [product, setProduct] = useState(null);
  // 數量 state
  const [qty, setQty] = useState(1);

  // 根據 id 取得商品資料
  useEffect(() => {
    const found = products.find(p => String(p.id) === String(id));
    setProduct(found || null);
    setQty(1);
  }, [id]);

  // 找不到商品時顯示
  if (!product) return <div>找不到商品</div>;

  // 加入購物車
  const handleAdd = () => {
    for (let i = 0; i < qty; i++) addToCart(product);
    message.success(`已加入購物車 x${qty}`);
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: 40 }}>
      <Card
        style={{ width: 400 }}
        cover={<img alt={product.name[i18n.language]} src={product.img} style={{ height: 300, objectFit: 'cover' }} />}
      >
        {/* 商品名稱、價格 */}
        <Card.Meta title={product.name[i18n.language]} description={`NT$${product.price}`} />
        {/* 數量調整與加入購物車 */}
        <div style={{ marginTop: 24, display: 'flex', alignItems: 'center', gap: 12 }}>
          <InputNumber min={1} max={99} value={qty} onChange={setQty} style={{ width: 60 }} />
          <Button type="primary" onClick={handleAdd}>
            加入購物車
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default ProductDetail;
