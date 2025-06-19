export const products = [
  // BIGBANG
  { id: 1, name: { zh: 'BIGBANG 專輯', en: 'BIGBANG Album', ja: 'BIGBANG アルバム', ko: 'BIGBANG 앨범' }, price: 1200, img: 'https://s.eslite.com/Upload/Product/201107/o/634454658572847500.jpg', category: 'album', group: 'BIGBANG' },
  { id: 2, name: { zh: 'BIGBANG 手燈', en: 'BIGBANG Lightstick', ja: 'BIGBANG ペンライト', ko: 'BIGBANG 응원봉' }, price: 1350, img: 'https://www.5music.com.tw/cdpic/zn2/2120253214415.jpg', category: 'lightstick', group: 'BIGBANG' },
  { id: 3, name: { zh: 'BIGBANG 衣服', en: 'BIGBANG Clothes', ja: 'BIGBANG 衣類', ko: 'BIGBANG 의류' }, price: 1500, img: 'https://gw.alicdn.com/imgextra/i1/903085375/O1CN01tlQwDh1pZnbOgQ2Dh_!!2-item_pic.png_.webp', category: 'clothes', group: 'BIGBANG' },
  { id: 4, name: { zh: 'BIGBANG 寫真書', en: 'BIGBANG Photobook', ja: 'BIGBANG 写真集', ko: 'BIGBANG 포토북' }, price: 800, img: 'https://s.yimg.com/cl/api/res/1.2/HSHduR.Fs8wuZqNkqzB.LA--/YXBwaWQ9eXR3YXVjdGlvbnNlcnZpY2U7aD01MjU7cT04NTtyb3RhdGU9YXV0bzt3PTcwMA--/https://s.yimg.com/ob/image/2c584e34-e220-4166-a356-c638cce4de09.jpg', category: 'photobook', group: 'BIGBANG' },
  // SEVENTEEN
  { id: 5, name: { zh: 'SEVENTEEN 專輯', en: 'SEVENTEEN Album', ja: 'SEVENTEEN アルバム', ko: 'SEVENTEEN 앨범' }, price: 950, img: 'https://www.5music.com.tw/cdpic/zn2/4120249259363.jpg', category: 'album', group: 'SEVENTEEN' },
  { id: 6, name: { zh: 'SEVENTEEN 手燈', en: 'SEVENTEEN Lightstick', ja: 'SEVENTEEN ペンライト', ko: 'SEVENTEEN 응원봉' }, price: 1050, img: 'https://cdn.store-assets.com/s/949601/f/10233893.jpeg', category: 'lightstick', group: 'SEVENTEEN' },
  { id: 7, name: { zh: 'SEVENTEEN 衣服', en: 'SEVENTEEN Clothes', ja: 'SEVENTEEN 衣類', ko: 'SEVENTEEN 의류' }, price: 1400, img: 'https://down-tw.img.susercontent.com/file/tw-11134207-7rasc-m1o4qzcb0zz16c', category: 'clothes', group: 'SEVENTEEN' },
  { id: 8, name: { zh: 'SEVENTEEN 寫真書', en: 'SEVENTEEN Photobook', ja: 'SEVENTEEN 写真集', ko: 'SEVENTEEN 포토북' }, price: 750, img: 'https://im1.book.com.tw/image/getImage?i=https://www.books.com.tw/img/002/022/36/0020223624.jpg&v=61404e11k&w=375&h=375', category: 'photobook', group: 'SEVENTEEN' },
  // ENHYPEN
  { id: 9, name: { zh: 'ENHYPEN 專輯', en: 'ENHYPEN Album', ja: 'ENHYPEN アルバム', ko: 'ENHYPEN 앨범' }, price: 900, img: 'https://cdn.cybassets.com/media/W1siZiIsIjI2ODA5L3Byb2R1Y3RzLzUwMjU3MjQxLzE3Mjg5NTc5ODdfMWNiZjY3ZTY2ZGFlYTEwYWRjMzIuanBlZyJdLFsicCIsInRodW1iIiwiNDgweDQ4MCJdXQ.jpeg?sha=e2ccc1e8d5901ab0', category: 'album', group: 'ENHYPEN' },
  { id: 10, name: { zh: 'ENHYPEN 手燈', en: 'ENHYPEN Lightstick', ja: 'ENHYPEN ペンライト', ko: 'ENHYPEN 응원봉' }, price: 980, img: 'https://img.shoplineapp.com/media/image_clips/673af5b6bb38a4000a948521/original.jpg?1731917237', category: 'lightstick', group: 'ENHYPEN' },
  { id: 11, name: { zh: 'ENHYPEN 衣服', en: 'ENHYPEN Clothes', ja: 'ENHYPEN 衣類', ko: 'ENHYPEN 의류' }, price: 1350, img: 'https://down-tw.img.susercontent.com/file/tw-11134201-7r98v-lz4i9kjc3wtwdf', category: 'clothes', group: 'ENHYPEN' },
  { id: 12, name: { zh: 'ENHYPEN 寫真書', en: 'ENHYPEN Photobook', ja: 'ENHYPEN 写真集', ko: 'ENHYPEN 포토북' }, price: 700, img: 'https://down-tw.img.susercontent.com/file/tw-11134207-7ras9-m184fsbhawns52', category: 'photobook', group: 'ENHYPEN' },
  // BLACKPINK
  { id: 13, name: { zh: 'BLACKPINK 專輯', en: 'BLACKPINK Album', ja: 'BLACKPINK アルバム', ko: 'BLACKPINK 앨범' }, price: 850, img: 'https://www.5music.com.tw/cdpic/zn2/120228114662.jpg', category: 'album', group: 'BLACKPINK' },
  { id: 14, name: { zh: 'BLACKPINK 手燈', en: 'BLACKPINK Lightstick', ja: 'BLACKPINK ペンライト', ko: 'BLACKPINK 응원봉' }, price: 1150, img: 'https://cafe24img.poxo.com/ygnext/web/product/big/202402/P0000LWO.jpg', category: 'lightstick', group: 'BLACKPINK' },
  { id: 15, name: { zh: 'BLACKPINK 衣服', en: 'BLACKPINK Clothes', ja: 'BLACKPINK 衣類', ko: 'BLACKPINK 의류' }, price: 1450, img: 'https://down-tw.img.susercontent.com/file/c200a6f2302d73266f92e14662eaffde', category: 'clothes', group: 'BLACKPINK' },
  { id: 16, name: { zh: 'BLACKPINK 寫真書', en: 'BLACKPINK Photobook', ja: 'BLACKPINK 写真集', ko: 'BLACKPINK 포토북' }, price: 850, img: 'https://im1.book.com.tw/image/getImage?i=https://www.books.com.tw/img/002/021/27/0020212760.jpg&v=5d0076a6k&w=375&h=375', category: 'photobook', group: 'BLACKPINK' },
  // BABYMONSTER
  { id: 17, name: { zh: 'BABYMONSTER 專輯', en: 'BABYMONSTER Album', ja: 'BABYMONSTER アルバム', ko: 'BABYMONSTER 앨범' }, price: 820, img: 'https://www.5music.com.tw/cdpic/zn2/2202410289100.jpg', category: 'album', group: 'BABYMONSTER' },
  { id: 18, name: { zh: 'BABYMONSTER 手燈', en: 'BABYMONSTER Lightstick', ja: 'BABYMONSTER ペンライト', ko: 'BABYMONSTER 응원봉' }, price: 1080, img: 'https://down-tw.img.susercontent.com/file/tw-11134207-7rbk7-m6wfkk0p8gv61c', category: 'lightstick', group: 'BABYMONSTER' },
  { id: 19, name: { zh: 'BABYMONSTER 衣服', en: 'BABYMONSTER Clothes', ja: 'BABYMONSTER 衣類', ko: 'BABYMONSTER 의류' }, price: 1300, img: 'https://down-tw.img.susercontent.com/file/tw-11134201-7ras9-m0nkv8vpqy1fa5', category: 'clothes', group: 'BABYMONSTER' },
  { id: 20, name: { zh: 'BABYMONSTER 寫真書', en: 'BABYMONSTER Photobook', ja: 'BABYMONSTER 写真集', ko: 'BABYMONSTER 포토북' }, price: 680, img: 'https://myship.7-11.com.tw/i/cgdm/GM2504035630634/2504030548830794.jpg', category: 'photobook', group: 'BABYMONSTER' },
  // IVE
  { id: 21, name: { zh: 'IVE 專輯', en: 'IVE Album', ja: 'IVE アルバム', ko: 'IVE 앨범' }, price: 870, img: 'https://www.5music.com.tw/cdpic/zn2/42024417485.jpg', category: 'album', group: 'IVE' },
  { id: 22, name: { zh: 'IVE 手燈', en: 'IVE Lightstick', ja: 'IVE ペンライト', ko: 'IVE 응원봉' }, price: 1120, img: 'https://www.5music.com.tw/cdpic/zn2/82023212797.jpg', category: 'lightstick', group: 'IVE' },
  { id: 23, name: { zh: 'IVE 衣服', en: 'IVE Clothes', ja: 'IVE 衣類', ko: 'IVE 의류' }, price: 1380, img: 'https://down-tw.img.susercontent.com/file/tw-11134201-7r98y-lszah8ox2zuq92', category: 'clothes', group: 'IVE' },
  { id: 24, name: { zh: 'IVE 寫真書', en: 'IVE Photobook', ja: 'IVE 写真集', ko: 'IVE 포토북' }, price: 720, img: 'https://down-tw.img.susercontent.com/file/tw-11134207-7qul4-ljp3484ebfbh94', category: 'photobook', group: 'IVE' },
  // ITZY
  { id: 25, name: { zh: 'ITZY 專輯', en: 'ITZY Album', ja: 'ITZY アルバム', ko: 'ITZY 앨범' }, price: 860, img: 'https://www.5music.com.tw/cdpic/zn2/320231211589.jpg', category: 'album', group: 'ITZY' },
  { id: 26, name: { zh: 'ITZY 手燈', en: 'ITZY Lightstick', ja: 'ITZY ペンライト', ko: 'ITZY 응원봉' }, price: 1090, img: 'https://shoplineimg.com/6528e1e10660e20062880be5/66f6190e3e7939000cd4534e/800x.jpg?', category: 'lightstick', group: 'ITZY' },
  { id: 27, name: { zh: 'ITZY 衣服', en: 'ITZY Clothes', ja: 'ITZY 衣類', ko: 'ITZY 의류' }, price: 1420, img: 'https://down-tw.img.susercontent.com/file/tw-11134201-7qul3-lkf3wlzae14o21', category: 'clothes', group: 'ITZY' },
  { id: 28, name: { zh: 'ITZY 寫真書', en: 'ITZY Photobook', ja: 'ITZY 写真集', ko: 'ITZY 포토북' }, price: 710, img: 'https://down-tw.img.susercontent.com/file/0f99466fedc1ebaaee8459002fbc78a3', category: 'photobook', group: 'ITZY' },
  // aespa
  { id: 29, name: { zh: 'aespa 專輯', en: 'aespa Album', ja: 'aespa アルバム', ko: 'aespa 앨범' }, price: 900, img: 'https://www.5music.com.tw/cdpic/zn2/420219302654.jpg', category: 'album', group: 'aespa' },
  { id: 30, name: { zh: 'aespa 手燈', en: 'aespa Lightstick', ja: 'aespa ペンライト', ko: 'aespa 응원봉' }, price: 1130, img: 'https://diz36nn4q02zr.cloudfront.net/webapi/imagesV3/Original/SalePage/7931111/0/638079112708800000?v=1', category: 'lightstick', group: 'aespa' },
  { id: 31, name: { zh: 'aespa 衣服', en: 'aespa Clothes', ja: 'aespa 衣類', ko: 'aespa 의류' }, price: 1390, img: 'https://img.gogoshop.cloud/151f7b26/Q_5AU5-0llZ.jpg', category: 'clothes', group: 'aespa' },
  { id: 32, name: { zh: 'aespa 寫真書', en: 'aespa Photobook', ja: 'aespa 写真集', ko: 'aespa 포토북' }, price: 730, img: 'https://www.5music.com.tw/cdpic/zn2/41202412301993.jpg', category: 'photobook', group: 'aespa' },
  // izna
  { id: 33, name: { zh: 'izna 專輯', en: 'izna Album', ja: 'izna アルバム', ko: 'izna 앨범' }, price: 780, img: 'https://www.5music.com.tw/cdpic/zn2/2202411154900.jpg', category: 'album', group: 'izna' },
  { id: 34, name: { zh: 'izna 手燈', en: 'izna Lightstick', ja: 'izna ペンライト', ko: 'izna 응원봉' }, price: 1070, img: 'https://i.imgur.com/34.jpg', category: 'lightstick', group: 'izna' },
  { id: 35, name: { zh: 'izna 衣服', en: 'izna Clothes', ja: 'izna 衣類', ko: 'izna 의류' }, price: 1360, img: 'https://down-tw.img.susercontent.com/file/tw-11134207-7rase-m44mkevzo8p77a', category: 'clothes', group: 'izna' },
  { id: 36, name: { zh: 'izna 寫真書', en: 'izna Photobook', ja: 'izna 写真集', ko: 'izna 포토북' }, price: 690, img: 'https://down-tw.img.susercontent.com/file/tw-11134207-7rbkc-m9a2qm0ab2lj3e', category: 'photobook', group: 'izna' },
];
