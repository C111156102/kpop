// 使用 Formik 製作註冊表單，驗證輸入、寫入 localStorage，並多語言顯示
import React from 'react';
import { Formik, Form, Field } from 'formik';
import { Button, Typography, Input, message } from 'antd';
import * as Yup from 'yup';
import { useTranslation } from 'react-i18next';

const { Title } = Typography;

const Register = () => {
  // 取得多語言 t 函式
  const { t } = useTranslation();
  return (
    <div style={{ maxWidth: 350, margin: '40px auto' }}>
      {/* 標題 */}
      <Title level={2}>{t('register_title')}</Title>
      {/* Formik 註冊表單 */}
      <Formik
        initialValues={{ email: '', password: '', confirm: '' }}
        validationSchema={Yup.object({
          email: Yup.string().email(t('email_format_error')).required(t('required')),
          password: Yup.string().min(6, t('min_6_chars')).required(t('required')),
          confirm: Yup.string().oneOf([Yup.ref('password'), null], t('password_not_match')).required(t('required')),
        })}
        onSubmit={(values, { resetForm }) => {
          // 取得現有 users
          const users = JSON.parse(localStorage.getItem('users') || '[]');
          // 檢查 email 是否已註冊
          if (users.find(u => u.email === values.email)) {
            message.error(t('email_registered'));
            return;
          }
          // 新增使用者到 localStorage
          users.push({ email: values.email, password: values.password });
          localStorage.setItem('users', JSON.stringify(users));
          message.success(t('register_success'));
          resetForm();
        }}
      >
        {/* 表單內容，含驗證錯誤顯示 */}
        {({ errors, touched }) => (
          <Form>
            <div style={{ marginBottom: 16 }}>
              <Field name="email" as={Input} placeholder="Email" />
              {touched.email && errors.email && <div style={{ color: 'red' }}>{errors.email}</div>}
            </div>
            <div style={{ marginBottom: 16 }}>
              <Field name="password" as={Input.Password} placeholder={t('password')} />
              {touched.password && errors.password && <div style={{ color: 'red' }}>{errors.password}</div>}
            </div>
            <div style={{ marginBottom: 16 }}>
              <Field name="confirm" as={Input.Password} placeholder={t('confirm_password')} />
              {touched.confirm && errors.confirm && <div style={{ color: 'red' }}>{errors.confirm}</div>}
            </div>
            <Button type="primary" htmlType="submit" block>{t('register')}</Button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default Register;
