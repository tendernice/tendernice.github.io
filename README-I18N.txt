TENDER & NICE V1.44 | 八國語言完整覆蓋包
以 V1.43 HANDOFF BASELINE 為基線，版面定位不變，僅新增語言選單與多語系頁面。
解壓後將根目錄內容上傳至 GitHub Pages 儲存庫根目錄，不要將外層資料夾包進網站路徑。

語言（8 種）：
- 繁體中文：根目錄（原站，網址不變）
- English：/en/    日本語：/ja/    한국어：/ko/
- Français：/fr/   Deutsch：/de/   Español：/es/   ไทย：/th/
西班牙文（西班牙＋拉丁美洲）與泰文（東南亞 SPA／沙龍市場）為新增開發市場；
越南文列為第 9 種備選，需要時可依同一架構加入 /vi/。

做法：
- 每種語言是獨立靜態頁面（非即時機器翻譯），可分享、可被搜尋引擎收錄；
  已加入 hreflang、canonical、og:locale 與多語 sitemap.xml（152 個網址）。
- 右上角金色語言選單：桌面顯示語言名稱，手機顯示代碼；切換語言停留在同一頁。
- 英／法／西／泰選單文字較長，1380px 以下自動改用原有漢堡選單，避免頁首溢出；
  德／日／韓僅微調字體與間距。原版面結構、圖片、影片、音樂均未更動。
- 全站 316 條文案逐條翻譯，含選單、產品、美妍誌、頁尾、圖片 alt、SEO 標題與描述；
  「待廠方確認／概念示意／依產品標示」等限定語在各語言均保留，未新增功效宣稱。
- 圖片內嵌的中文文字（如包裝概念圖）未更動；外泌體頁維持 noindex。
- canonical 與 hreflang 沿用原站正式網域 tendernice.com.tw；
  若正式網域不同，上線前需全站替換該網域。

驗收：8 語系 × 26 頁，站內連結無缺檔；英／法／德／西／泰／韓頁面無中文殘留
（語言選單中的「繁體中文／日本語」為母語名稱，屬正常）；JS 語法與 JSON-LD 檢查通過。
正式發布前，建議各市場母語者再校對一次產品名與法規用語（如美白／Brightening 表述）。

V1.45: OEM/ODM page in the 7 non-Chinese languages now uses English-label concept images (oem-cream-en.webp / oem-rose-en.webp / oem-serum-en.webp). Chinese pages unchanged.

V1.46（取代 V1.45）：頁尾版權列下方新增製作署名
「Powered by 驅動城市網路行銷」單一連結至 https://skyseo119.com，
8 語系共 160 個正式內容頁每頁皆有；s01–s06 轉址頁即時跳轉、不放署名。
