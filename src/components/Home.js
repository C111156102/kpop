// 首頁，顯示大圖輪播、精選商品卡片，支援加入購物車、數量調整
import React, { useContext, useState } from 'react';
import { Typography, Button, Carousel, message } from 'antd';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { products } from '../models/products';
import { CartContext } from '../models/CartContext';
import { useTranslation } from 'react-i18next';

const { Title, Paragraph } = Typography;

const Home = () => {
  // 取得加入購物車方法
  const { addToCart } = useContext(CartContext);
  // 取得多語言 t 函式
  const { t, i18n } = useTranslation();
  // 用物件記錄每個商品的數量
  const [qtys, setQtys] = useState({});
  // 商品數量調整
  const handleQtyChange = (id, value) => {
    setQtys(q => ({ ...q, [id]: Math.max(1, Math.min(99, Number(value)||1)) }));
  };
  // 加入購物車
  const handleAdd = (product) => {
    const qty = qtys[product.id] || 1;
    for (let i = 0; i < qty; i++) addToCart(product);
    message.success(t('add_to_cart') + ` x${qty}`);
  };
  return (
    <div style={{ textAlign: 'center', padding: '60px 20px' }}>
      <Title level={1} style={{ color: '#e91e63' }}>{t('KPOP STORE')}</Title>
      <div style={{ width: '100vw', position: 'relative', left: '50%', right: '50%', marginLeft: '-50vw', marginRight: '-50vw', minHeight: 0 }}>
        <Carousel autoplay dotPosition="bottom" style={{ borderRadius: 0, overflow: 'hidden' }}>
          <div>
            <img src="https://4kwallpapers.com/images/wallpapers/babymonster-ruka--20329.jpg" alt="KPOP1" style={{ width: '100vw', height: '100vh', minHeight: 350, objectFit: 'cover', display: 'block' }} />
          </div>
          <div>
            <img src="https://pbs.twimg.com/media/GdeGg-7aAAAlEdJ?format=jpg&name=large" alt="KPOP2" style={{ width: '100vw', height: '100vh', minHeight: 350, objectFit: 'cover', display: 'block' }} />
          </div>
          <div>
            <img src="https://images.steamusercontent.com/ugc/40074698707143285/F975F45834C8DDC097D3BCEFCBE9A9BB4C6D84C6/?imw=5000&imh=5000&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=false" alt="KPOP3" style={{ width: '100vw', height: '100vh', minHeight: 350, objectFit: 'cover', display: 'block' }} />
          </div>
        </Carousel>
        <style>{`
          .slick-slide > div > div:hover img {
            transform: scale(1.06);
          }
          .slick-slide > div > div:hover .product-hover-mask {
            opacity: 1;
            pointer-events: auto;
          }
          .slick-slide > div > div > img[alt^='KPOP'] {
            transform: none !important;
            transition: none !important;
          }
        `}</style>
      </div>
      <Paragraph style={{ fontSize: 18 }}>
        {t('home_desc')}
      </Paragraph>
      {/* <Button type="primary" size="large" href="/products" style={{ marginTop: 32 }}>
        立即逛逛
      </Button> */}
      {/* 精選商品輪播區塊 */}
      <div style={{ maxWidth: 1400, margin: '40px auto 0 auto', padding: '0 16px' }}>
        <h2 style={{ textAlign: 'center', fontWeight: 'bold', fontSize: 26, margin: '32px 0 18px 0', letterSpacing: 1 }}>
          {t('featured_products')}
        </h2>
        <Slider
          dots
          infinite
          speed={500}
          slidesToShow={4}
          slidesToScroll={4}
          responsive={[
            { breakpoint: 1200, settings: { slidesToShow: 3, slidesToScroll: 3 } },
            { breakpoint: 900, settings: { slidesToShow: 2, slidesToScroll: 2 } },
            { breakpoint: 600, settings: { slidesToShow: 1, slidesToScroll: 1 } },
          ]}
          arrows
        >
          {products.slice(0, 12).map(product => (
            <div key={product.id} style={{ padding: 12 }}>
              <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 2px 12px #eee', padding: 18, textAlign: 'center', position: 'relative', transition: 'box-shadow 0.2s', height: 420, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', overflow: 'hidden' }}>
                <div style={{ position: 'relative', marginBottom: 16 }}>
                  <img src={product.img} alt={product.name} style={{ width: '100%', height: 220, objectFit: 'cover', borderRadius: 12, background: '#f5f5f5', transition: 'transform 0.3s' }} />
                  <div style={{
                    position: 'absolute',
                    top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.18)',
                    opacity: 0,
                    transition: 'opacity 0.3s',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    pointerEvents: 'none',
                  }} className="product-hover-mask">
                    <span style={{ background: '#fff', color: '#e91e63', fontWeight: 'bold', borderRadius: 20, padding: '8px 18px', fontSize: 15, boxShadow: '0 2px 8px #aaa' }}>{t('quick_view')}</span>
                  </div>
                </div>
                <div style={{ fontWeight: 'bold', fontSize: 17, marginBottom: 8, minHeight: 44 }}>{product.name[i18n.language]}</div>
                <div style={{ color: '#e91e63', fontWeight: 'bold', fontSize: 18, marginBottom: 8 }}>NT${product.price.toLocaleString()}</div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                  <input type="number" min={1} max={99} value={qtys[product.id] || 1} onChange={e => handleQtyChange(product.id, e.target.value)} style={{ width: 60, fontSize: 15, borderRadius: 6, border: '1px solid #ddd', padding: '2px 8px' }} />
                  <button style={{ background: '#1976d2', color: '#fff', border: 'none', borderRadius: 6, padding: '6px 16px', fontWeight: 'bold', cursor: 'pointer' }} onClick={() => handleAdd(product)}>{t('add_to_cart')}</button>
                </div>
              </div>
            </div>
          ))}
        </Slider>
        <style>{`
          .slick-slide > div > div:hover img {
            transform: scale(1.06);
          }
          .slick-slide > div > div:hover .product-hover-mask {
            opacity: 1;
            pointer-events: auto;
          }
        `}</style>
      </div>
      {/* 下方三個團體精選區塊 */}
      <div style={{ maxWidth: 1400, margin: '48px auto 0 auto', padding: '0 16px', display: 'flex', gap: 32, justifyContent: 'center', flexWrap: 'wrap' }}>
        {["BABYMONSTER", "izna", "IVE"].map(group => {
          const groupProduct = products.find(p => p.group === group);
          if (!groupProduct) return null;
          return (
            <div key={group} className="featured-group-card" style={{ background: '#fff', borderRadius: 16, boxShadow: '0 2px 12px #eee', padding: 24, width: 320, textAlign: 'center', transition: 'box-shadow 0.2s', overflow: 'hidden' }}>
              <div className="featured-img-wrap" style={{ position: 'relative', marginBottom: 16, overflow: 'hidden', borderRadius: 12 }}>
                <img src={groupProduct.img} alt={groupProduct.name} style={{ width: '100%', height: 180, objectFit: 'cover', borderRadius: 12, background: '#f5f5f5', transition: 'transform 0.3s' }} />
              </div>
              <div style={{ fontWeight: 'bold', fontSize: 18, marginBottom: 8 }}>{groupProduct.name[i18n.language]}</div>
              <div style={{ color: '#e91e63', fontWeight: 'bold', fontSize: 17, marginBottom: 8 }}>NT${groupProduct.price.toLocaleString()}</div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 8 }}>
                <input type="number" min={1} max={99} value={qtys[groupProduct.id] || 1} onChange={e => handleQtyChange(groupProduct.id, e.target.value)} style={{ width: 60, fontSize: 15, borderRadius: 6, border: '1px solid #ddd', padding: '2px 8px' }} />
                <button style={{ background: '#1976d2', color: '#fff', border: 'none', borderRadius: 6, padding: '6px 16px', fontWeight: 'bold', cursor: 'pointer' }} onClick={() => handleAdd(groupProduct)}>{t('add_to_cart')}</button>
              </div>
            </div>
          );
        })}
        <style>{`
          .featured-img-wrap:hover img {
            transform: scale(1.06);
          }
        `}</style>
      </div>
    </div>
  );
};

export default Home;
