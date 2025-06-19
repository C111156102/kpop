// 頁尾平台資訊元件，顯示平台簡介、聯絡方式、主要連結
import React from 'react';
import { Typography, Row, Col } from 'antd';
import { useTranslation } from 'react-i18next';

const { Paragraph, Title } = Typography;

const FooterInfo = () => {
  // 取得多語言 t 函式
  const { t } = useTranslation();
  return (
    <footer style={{ background: '#222', color: '#fff', padding: '40px 0 20px 0', marginTop: 60 }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 16px' }}>
        <Row gutter={32}>
          <Col xs={24} md={12}>
            {/* 關於平台 */}
            <Title level={4} style={{ color: '#fff', marginBottom: 12 }}>{t('about_x_kpop')}</Title>
            <Paragraph style={{ color: '#ccc', fontSize: 15 }}>
              {t('about_x_kpop_desc')}<br />
              {t('customer_service')}<br />
            </Paragraph>
          </Col>
          <Col xs={24} md={12}>
            {/* 主要連結 */}
            <Title level={4} style={{ color: '#fff', marginBottom: 12 }}>{t('platform_info')}</Title>
            <Paragraph style={{ color: '#ccc', fontSize: 15 }}>
              <a href="/" style={{ color: '#fff' }}>{t('home_title')}</a>｜
              <a href="/contact" style={{ color: '#fff' }}>{t('contact_us')}</a>｜
              <a href="/orders" style={{ color: '#fff' }}>{t('order_history')}</a>｜<br />
              <a href="/products?groupType=boy" style={{ color: '#fff' }}>{t('group_category')}</a>｜
              <a href="/products?category=album" style={{ color: '#fff' }}>{t('product_category')}</a>｜
              <a href="/products" style={{ color: '#fff' }}>{t('all_products')}</a><br />
              Copyright ©X-KPOP All Rights Reserved.
            </Paragraph>
          </Col>
        </Row>
      </div>
    </footer>
  );
};

export default FooterInfo;
