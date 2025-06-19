import React from 'react';
import AppRouter from './routes/AppRouter';
import 'antd/dist/reset.css';
import './App.css';
import FooterInfo from './components/FooterInfo';
import './i18n';

function App() {
  return (
    <>
      <AppRouter />
      <FooterInfo />
    </>
  );
}

export default App;
