// 商品列表頁，支援多重篩選、關鍵字搜尋、商品卡片、加入購物車
import React, { useState, useContext, useMemo, useEffect } from 'react';
import { Card, InputNumber, message, Input, Slider } from 'antd';
import { Link, useLocation } from 'react-router-dom';
import { products } from '../models/products';
import { CartContext } from '../models/CartContext';
import { useTranslation } from 'react-i18next';
import { SearchOutlined } from '@ant-design/icons';

// 男團、女團分組
const boyGroups = ['BIGBANG', 'SEVENTEEN', 'ENHYPEN'];
const girlGroups = ['BLACKPINK', 'BABYMONSTER', 'IVE', 'ITZY', 'aespa', 'izna'];

const ProductList = () => {
  // 搜尋、篩選、數量等 state
  const [keyword, setKeyword] = useState('');
  const [group, setGroup] = useState('');
  const [category, setCategory] = useState('');
  const [qtys, setQtys] = useState({});
  const [groupType, setGroupType] = useState('');
  const { addToCart } = useContext(CartContext);
  const location = useLocation();
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const { i18n, t } = useTranslation();

  // 判斷是否為全部商品頁
  const isAllProductsPage = location.pathname === '/products' && !location.search;

  // 根據篩選條件過濾商品
  const filtered = useMemo(() => {
    let result = products;
    if (groupType === 'boy') {
      result = result.filter(product => boyGroups.includes(product.group));
    } else if (groupType === 'girl') {
      result = result.filter(product => girlGroups.includes(product.group));
    } else if (group) {
      result = result.filter(product => product.group === group);
    }
    if (category) {
      result = result.filter(product => product.category === category);
    }
    if (keyword) {
      // 支援多語言商品名稱搜尋
      result = result.filter(product =>
        Object.values(product.name).some(nameStr => nameStr.includes(keyword))
      );
    }
    if (isAllProductsPage) {
      result = result.filter(product => product.price >= priceRange[0] && product.price <= priceRange[1]);
    }
    return result;
  }, [keyword, group, category, groupType, priceRange, isAllProductsPage]);

  // 商品數量調整
  const handleQtyChange = (id, value) => {
    setQtys(q => ({ ...q, [id]: value }));
  };
  // 加入購物車
  const handleAddToCart = (product) => {
    const qty = qtys[product.id] || 1;
    for (let i = 0; i < qty; i++) addToCart(product);
    message.success(`已加入購物車 x${qty}`);
  };

  // 監聽網址參數變化，自動套用篩選
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const groupTypeParam = params.get('groupType');
    const categoryParam = params.get('category');
    const searchParam = params.get('search') || params.get('keyword');
    if (searchParam) setKeyword(searchParam);
    if (groupTypeParam === 'boy' || groupTypeParam === 'girl') {
      setGroupType(groupTypeParam);
      setGroup('');
      setCategory('');
    } else if (categoryParam) {
      setCategory(categoryParam);
      setGroup('');
      setGroupType('');
    } else if (!searchParam) {
      setGroupType('');
      setGroup('');
      setCategory('');
    }
  }, [location.search]);

  // 團體、分類、價格選項
  const minPrice = 0;
  const maxPrice = 2000;
  const groups = [
    { value: '', label: t('all_groups') },
    { value: 'BIGBANG', label: 'BIGBANG' },
    { value: 'SEVENTEEN', label: 'SEVENTEEN' },
    { value: 'ENHYPEN', label: 'ENHYPEN' },
    { value: 'BLACKPINK', label: 'BLACKPINK' },
    { value: 'BABYMONSTER', label: 'BABYMONSTER' },
    { value: 'IVE', label: 'IVE' },
    { value: 'ITZY', label: 'ITZY' },
    { value: 'aespa', label: 'aespa' },
    { value: 'izna', label: 'izna' },
  ];
  const categories = [
    { value: '', label: t('all_categories') },
    { value: 'album', label: t('category_album') },
    { value: 'lightstick', label: t('category_lightstick') },
    { value: 'clothes', label: t('category_clothes') },
    { value: 'photobook', label: t('category_photobook') },
  ];

  return (
    <div style={{ display: 'flex', gap: 32, alignItems: 'flex-start', padding: 24 }}>
      {/* 左側分類篩選區塊 */}
      {isAllProductsPage && (
        <div style={{ minWidth: 200, background: '#fafafa', borderRadius: 8, padding: 20, boxShadow: '0 2px 8px #eee' }}>
          <div style={{ fontWeight: 'bold', marginBottom: 12 }}>{t('group')}</div>
          {groups.map(g => (
            <div
              key={g.value}
              style={{
                padding: '6px 0',
                cursor: 'pointer',
                color: group === g.value ? '#e91e63' : '#222',
                fontWeight: group === g.value ? 'bold' : 'normal',
              }}
              onClick={() => setGroup(g.value)}
            >
              {g.label}
            </div>
          ))}
          <div style={{ fontWeight: 'bold', margin: '20px 0 12px 0' }}>{t('product_type')}</div>
          {categories.map(c => (
            <div
              key={c.value}
              style={{
                padding: '6px 0',
                cursor: 'pointer',
                color: category === c.value ? '#e91e63' : '#222',
                fontWeight: category === c.value ? 'bold' : 'normal',
              }}
              onClick={() => setCategory(c.value)}
            >
              {c.label}
            </div>
          ))}
          <div style={{ fontWeight: 'bold', margin: '20px 0 8px 0' }}>{t('price_range')}</div>
          <Slider
            range
            min={minPrice}
            max={maxPrice}
            value={priceRange}
            onChange={setPriceRange}
            step={50}
            style={{ marginBottom: 8 }}
          />
          <div style={{ fontSize: 15, color: '#222', fontWeight: 'bold', marginBottom: 8, textAlign: 'center' }}>
            {`NT$${priceRange[0]} ~ NT$${priceRange[1]}`}
          </div>
        </div>
      )}
      {/* 右側商品區塊 */}
      <div style={{ flex: 1 }}>
        <div style={{ marginBottom: 24, display: 'flex', gap: 0 }}>
          <form className="search-bar-form" style={{ width: '100%' }} onSubmit={e => { e.preventDefault(); }}>
            <Input
              className="product-list-search"
              placeholder={t('search_placeholder')}
              value={keyword}
              onChange={e => setKeyword(e.target.value)}
              style={{ width: 200, height: 40, borderTopRightRadius: 0, borderBottomRightRadius: 0, fontSize: 16 }}
            />
            <button
              type="button"
              onClick={() => { if (keyword.trim()) setKeyword(keyword.trim()); }}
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
              <SearchOutlined style={{ fontSize: 22 }} />
            </button>
          </form>
        </div>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 24,
          justifyContent: filtered.length === 1 ? 'center' : 'flex-start'
        }}>
          {filtered.map(product => (
            <Card
              key={product.id}
              hoverable
              style={{ borderRadius: 12, boxShadow: '0 2px 8px #eee', maxWidth: 260, width: '100%' }}
              cover={<img alt={product.name[i18n.language]} src={product.img} style={{ display: 'block', maxWidth: '100%', height: 'auto', objectFit: 'unset', objectPosition: 'center', borderTopLeftRadius: 12, borderTopRightRadius: 12, background: '#f5f5f5', margin: '0 auto' }} />}
              actions={[]}
            >
              <Card.Meta title={<span style={{ fontWeight: 'bold' }}>{product.name[i18n.language]}</span>} description={<span>NT${product.price}</span>} />
              <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                <InputNumber min={1} max={99} value={qtys[product.id] || 1} onChange={v => handleQtyChange(product.id, v)} style={{ width: 80, fontSize: 16, background: '#fff', border: '1.5px solid #e0e0e0', borderRadius: 8 }} />
                <a onClick={() => handleAddToCart(product)} style={{ fontWeight: 'bold', color: '#1976d2', background: '#f5faff', borderRadius: 6, padding: '6px 16px', border: '1.5px solid #1976d2' }}>{t('add_to_cart')}</a>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductList;
