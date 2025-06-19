// 商品篩選元件，提供關鍵字、團體、分類、價格區間等多重篩選，回傳給父元件
import React, { useState, useCallback, useMemo } from 'react';
import { Input, Select, Slider } from 'antd';

const { Option } = Select;

// 團體與分類選項
const groups = [
  { value: '', label: '全部團體' },
  // 男團
  { value: 'BIGBANG', label: 'BIGBANG' },
  { value: 'SEVENTEEN', label: 'SEVENTEEN' },
  { value: 'ENHYPEN', label: 'ENHYPEN' },
  // 女團
  { value: 'BLACKPINK', label: 'BLACKPINK' },
  { value: 'BABYMONSTER', label: 'BABYMONSTER' },
  { value: 'IVE', label: 'IVE' },
  { value: 'ITZY', label: 'ITZY' },
  { value: 'aespa', label: 'aespa' },
  { value: 'izna', label: 'izna' },
];
const categories = [
  { value: '', label: '全部種類' },
  { value: 'album', label: '專輯' },
  { value: 'lightstick', label: '手燈' },
  { value: 'clothes', label: '衣服' },
  { value: 'photobook', label: '寫真書' },
];

// React.memo 提升效能，onFilter 回傳篩選條件
const ProductFilter = React.memo(({ onFilter }) => {
  // 各篩選條件 state
  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState('');
  const [group, setGroup] = useState('');
  const [price, setPrice] = useState([0, 2000]);

  // 任一條件變動時，回傳給父元件
  const handleChange = useCallback(() => {
    onFilter({ keyword, category, group, price });
  }, [keyword, category, group, price, onFilter]);

  // 團體、分類下拉選單選項
  const groupOptions = useMemo(() => groups.map(c => <Option key={c.value} value={c.value}>{c.label}</Option>), []);
  const categoryOptions = useMemo(() => categories.map(c => <Option key={c.value} value={c.value}>{c.label}</Option>), []);

  return (
    // 篩選區塊，含關鍵字、團體、分類、價格
    <div style={{ display: 'flex', gap: 16, marginBottom: 24, flexWrap: 'wrap', alignItems: 'center' }}>
      <Input
        placeholder="搜尋商品關鍵字"
        value={keyword}
        onChange={e => { setKeyword(e.target.value); setTimeout(handleChange, 0); }}
        style={{ width: 160 }}
      />
      <Select
        value={group}
        onChange={v => { setGroup(v); setTimeout(handleChange, 0); }}
        style={{ width: 120 }}
      >
        {groupOptions}
      </Select>
      <Select
        value={category}
        onChange={v => { setCategory(v); setTimeout(handleChange, 0); }}
        style={{ width: 120 }}
      >
        {categoryOptions}
      </Select>
      <div style={{ width: 180 }}>
        <span style={{ marginRight: 8 }}>價格</span>
        <Slider
          range
          min={0}
          max={2000}
          step={50}
          value={price}
          onChange={v => { setPrice(v); setTimeout(handleChange, 0); }}
        />
      </div>
    </div>
  );
});

export default ProductFilter;
