// 聯絡我們頁面，表單送出後顯示感謝訊息
import React, { useState } from 'react';
import { Typography, Form, Input, Button, Card } from 'antd';
import { useTranslation } from 'react-i18next';

const { Title, Paragraph } = Typography;

const ContactUs = () => {
  // 取得多語言 t 函式
  const { t } = useTranslation();
  // 是否已送出表單
  const [submitted, setSubmitted] = useState(false);
  return (
    <Card style={{ maxWidth: 500, margin: '40px auto', borderRadius: 8, boxShadow: '0 2px 8px #eee' }}>
      {/* 標題與說明 */}
      <Title level={2} style={{ textAlign: 'center', marginBottom: 16 }}>{t('contact_us')}</Title>
      <Paragraph style={{ textAlign: 'center', color: '#888' }}>
        {t('customer_service')}
      </Paragraph>
      {/* 送出後顯示感謝訊息 */}
      {submitted ? (
        <div style={{ textAlign: 'center', color: '#1976d2', fontWeight: 'bold', fontSize: 18, margin: '32px 0' }}>{t('contact_sent')}</div>
      ) : (
        // 聯絡我們表單
        <Form layout="vertical" onFinish={() => setSubmitted(true)}>
          <Form.Item label={t('name')} name="name" rules={[{ required: true, message: t('input_name') }]}>
            <Input />
          </Form.Item>
          <Form.Item label="Email" name="email" rules={[{ required: true, message: t('input_email') }]}>
            <Input />
          </Form.Item>
          <Form.Item label={t('message_content')} name="message" rules={[{ required: true, message: t('input_message') }]}>
            <Input.TextArea rows={4} />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" block>{t('submit')}</Button>
          </Form.Item>
        </Form>
      )}
    </Card>
  );
};

export default ContactUs;
