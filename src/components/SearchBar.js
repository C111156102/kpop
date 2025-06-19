// 搜尋列元件，提供商品關鍵字搜尋功能，導向商品列表頁
import React, { useState } from 'react';
import { Input } from 'antd';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { SearchOutlined } from '@ant-design/icons';

const SearchBar = () => {
  // 取得多語言 t 函式
  const { t } = useTranslation();
  // 搜尋框輸入值
  const [value, setValue] = useState('');
  // react-router 導航
  const navigate = useNavigate();

  // 提交搜尋時導向商品列表頁，帶入關鍵字
  const onSearch = (e) => {
    e.preventDefault();
    if (value.trim()) {
      navigate(`/products?search=${encodeURIComponent(value.trim())}`);
    }
  };

  return (
    // 搜尋表單，input 與搜尋按鈕
    <form onSubmit={onSearch} style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
      <Input
        placeholder={t('search_placeholder')}
        value={value}
        onChange={e => setValue(e.target.value)}
        style={{
          width: 200,
          height: 40,
          borderTopRightRadius: 0,
          borderBottomRightRadius: 0,
          fontSize: 16
        }}
      />
      <button
        type="submit"
        style={{
          height: 40,
          width: 48,
          border: 'none',
          background: '#1976d2',
          color: '#fff',
          borderTopRightRadius: 8,
          borderBottomRightRadius: 8,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          marginLeft: 0
        }}
        aria-label="search"
      >
        {/* 搜尋 icon */}
        <SearchOutlined style={{ fontSize: 22 }} />
      </button>
    </form>
  );
};

export default SearchBar;
