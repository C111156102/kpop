// 平台 Logo 元件，點擊可回首頁
import React from 'react';
import { Link } from 'react-router-dom';

const Logo = () => (
  <Link to="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
    {/* Logo 圖片 */}
    <img src="https://img.freepik.com/free-vector/k-pop-music-concept_23-2148624077.jpg?semt=ais_hybrid&w=740" alt="X-KPOP" style={{ height: 40, width: 40, objectFit: 'cover', borderRadius: 8, marginRight: 8 }} />
    {/* 平台名稱 */}
    <span style={{ fontWeight: 'bold', fontSize: 22, color: '#e91e63', letterSpacing: 2 }}>X-KPOP</span>
  </Link>
);

export default Logo;
