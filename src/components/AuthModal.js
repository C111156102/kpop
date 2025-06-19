// 登入/註冊彈窗元件，切換登入與註冊頁籤，內含 Login 與 Register 元件
import React, { useState } from 'react';
import { Modal, Tabs } from 'antd';
import { useTranslation } from 'react-i18next';
import Login from './Login';
import Register from './Register';

const AuthModal = ({ visible, onClose }) => {
  // 控制分頁（登入/註冊）
  const [tab, setTab] = useState('login');
  const { t } = useTranslation();
  return (
    <Modal
      open={visible}
      onCancel={onClose}
      footer={null}
      width={380}
      centered
      destroyOnHidden
    >
      {/* 分頁切換登入/註冊 */}
      <Tabs activeKey={tab} onChange={setTab} centered>
        <Tabs.TabPane tab={t('login')} key="login">
          <Login hideTitle />
        </Tabs.TabPane>
        <Tabs.TabPane tab={t('register')} key="register">
          <Register hideTitle />
        </Tabs.TabPane>
      </Tabs>
    </Modal>
  );
};

export default AuthModal;
