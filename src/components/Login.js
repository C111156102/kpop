import React from 'react';
import { Formik, Form, Field } from 'formik';
import { Button, Typography, Input, message } from 'antd';
import * as Yup from 'yup';
import { useTranslation } from 'react-i18next';

const { Title } = Typography;

const Login = () => {
  const { t } = useTranslation();
  return (
    <div style={{ maxWidth: 350, margin: '40px auto' }}>
      <Title level={2}>{t('login_title')}</Title>
      <Formik
        initialValues={{ email: '', password: '' }}
        validationSchema={Yup.object({
          email: Yup.string().email(t('email_format_error')).required(t('required')),
          password: Yup.string().min(6, t('min_6_chars')).required(t('required')),
        })}
        onSubmit={(values) => {
          const users = JSON.parse(localStorage.getItem('users') || '[]');
          const found = users.find(u => u.email === values.email && u.password === values.password);
          if (found) {
            localStorage.setItem('currentUser', values.email);
            window.dispatchEvent(new Event('login'));
            message.success(t('login_success'));
          } else {
            message.error(t('login_fail'));
          }
        }}
      >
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
            <Button type="primary" htmlType="submit" block>{t('login')}</Button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default Login;
