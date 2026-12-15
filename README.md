KPOP 週邊商城

參考 Buyee、KPM、K-MONSTAR 等跨境與韓流電商平台設計的 KPOP 週邊購物網站，支援中、英、日、韓四語系切換、多重條件篩選與完整前端購物結帳流程。

畫面預覽 / Demo

• 線上 Demo：（填入你的 GitHub Pages / Vercel 網址）
• 畫面截圖：（建議放首頁、商品篩選頁、購物車抽屜 2～3 張截圖）

核心功能

• 多語系國際化（i18n）： 支援中文、英文、日文、韓文即時切換，涵蓋導覽列與註冊等介面文案。
• 導覽與多重篩選： 提供全站關鍵字搜尋，以及依團體、商品分類、價格區間組合篩選。
• 購物車與結帳流程： 實作獨立購物車頁與右側滑出式抽屜（CartDrawer），支援新增、移除與即時金額試算，並串接結帳表單與訂單查詢。
• 會員與表單驗證： 支援頁籤切換式登入／註冊彈窗（AuthModal），以及註冊、登入、結帳、聯絡我們表單驗證。

技術棧

• 前端框架與路由： React、React Router
• 狀態管理與資料保存： React Context API、LocalStorage
• 表單與驗證： Formik、Yup
• UI 元件庫： Ant Design
• 多語系： react-i18next

專案結構重點

• AppRouter.js：管理首頁、商品列表、商品詳情、購物車、結帳、訂單查詢、會員與聯絡我們等路由，並包覆全域購物車狀態。
• CartContext.js：集中管理跨頁面共享的購物車資料與操作方法。
• HeaderNav.js / SearchBar.js / ProductFilter.js：負責全站導覽、關鍵字搜尋與多條件篩選回傳。
• Cart.js / CartDrawer.js / Checkout.js：處理購物車檢視、側邊抽屜互動與結帳寫入訂單。
• AuthModal.js / Login.js / Register.js / ContactUs.js / FooterInfo.js：會員驗證彈窗、客服表單與共用頁尾資訊。

本地啟動方式

1. 下載專案並安裝套件：npm install
2. 啟動開發伺服器：npm start（若使用 Vite 建置，請改填 npm run dev）

已知限制與後續優化方向

• 目前會員、購物車與訂單資料皆以 LocalStorage 模擬持久化，後續可串接後端 RESTful API 與資料庫。
